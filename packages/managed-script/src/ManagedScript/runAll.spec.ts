import type { Buffer } from 'node:buffer';

import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { PassThrough } from 'node:stream';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ManagedScriptEnv } from '../ManagedScriptEnv.js';
import * as runScriptHandler from './handler/RunScript.js';
import { listScripts } from './listScripts.js';
import { runAll } from './runAll.js';

vi.mock('./listScripts.js', () => ({
  listScripts: vi.fn(),
}));

describe(runAll, () => {
  let cwd: string;

  beforeEach(async () => {
    vi.clearAllMocks();
    cwd = await fs.mkdtemp(path.join(os.tmpdir(), 'managed-script-run-all-'));
    vi.mocked(listScripts).mockResolvedValue([]);
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    await fs.rm(cwd, { force: true, recursive: true });
  });

  const parameters = { scriptPrefix: 'build', scriptSeparator: '/' };
  const env = { npm_config_user_agent: 'npm/10.0.0 node/v22.0.0' };

  it('runs matching tasks concurrently by default and sequentially when requested', async () => {
    vi.mocked(listScripts).mockResolvedValue(['build/one', 'build/two']);
    const { promise: gate, resolve: release } = Promise.withResolvers<undefined>();
    let started = 0;
    const handler = vi.spyOn(runScriptHandler, 'RunScript').mockImplementation(async () => {
      started++;
      await gate;
      return 0;
    });

    const execution = runAll(parameters, { cwd, env });
    await vi.waitFor(() => expect(started).toBe(2));
    release(undefined);
    await execution;

    const order: Array<string | undefined> = [];
    handler.mockImplementation(async ({ parameters: { scriptName } }) => {
      order.push(scriptName);
      return 0;
    });
    await runAll({ ...parameters, parallel: false }, { cwd, env });
    expect(order).toEqual(['build/one', 'build/two']);
  });

  it('stops sequential execution when a task fails', async () => {
    vi.mocked(listScripts).mockResolvedValue(['build/one', 'build/two']);
    const handler = vi.spyOn(runScriptHandler, 'RunScript').mockRejectedValue(new Error('task failed'));

    await expect(runAll({ ...parameters, parallel: false }, { cwd, env })).rejects.toThrow('task failed');
    expect(handler).toHaveBeenCalledOnce();
  });

  it('writes the recursion warning to the context stderr', async () => {
    await fs.writeFile(path.join(cwd, 'package.json'), JSON.stringify({
      scripts: { 'build/active': 'echo package', 'build/active!': 'echo override' },
    }));
    vi.mocked(listScripts).mockResolvedValue(['build/active']);
    const stderr = new PassThrough();
    let output = '';
    stderr.on('data', (chunk: Buffer) => {
      output += chunk.toString();
    });
    const handler = vi.spyOn(runScriptHandler, 'RunScript');

    await runAll(
      parameters,
      { cwd, env: { ...env, [ManagedScriptEnv.Name]: 'build/active' }, stdio: ['ignore', 'ignore', stderr] },
    );

    expect(handler).not.toHaveBeenCalled();
    expect(output).toContain('Skipping active script "build/active" to prevent recursion.');
  });

  it('runs overrides and package-only scripts with the context environment and stdio', async () => {
    const node = JSON.stringify(process.execPath);
    await fs.writeFile(path.join(cwd, 'package.json'), JSON.stringify({
      'managed-script': {
        scripts: { 'build/shared': `${node} -e "console.log('configured-output')"` },
      },
      'scripts': {
        'build/package': `${node} -e "console.log('package-' + process.env.RUN_ALL_TEST)"`,
        'build/shared': 'echo wrong',
        'build/shared!': `${node} -e "console.log('override-' + process.env.RUN_ALL_TEST)"`,
      },
    }));
    vi.mocked(listScripts).mockResolvedValue(['build/shared']);
    const outputPath = path.join(cwd, 'output.txt');
    const output = await fs.open(outputPath, 'w');
    try {
      await runAll(
        { ...parameters, parallel: false },
        { cwd, env: { ...env, RUN_ALL_TEST: 'context' }, stdio: ['ignore', output.fd, output.fd] },
      );
    } finally {
      await output.close();
    }

    const result = await fs.readFile(outputPath, 'utf8');
    expect(result).toContain('override-context');
    expect(result).toContain('package-context');
    expect(result).not.toContain('configured-output');
    expect(result).not.toContain('wrong');
  });

  it('honors dryRun for managed and package scripts', async () => {
    const marker = path.join(cwd, 'marker');
    await fs.writeFile(path.join(cwd, 'package.json'), JSON.stringify({
      'managed-script': { scripts: { 'build/managed': `touch ${marker}` } },
      'scripts': { 'build/package': `touch ${marker}` },
    }));
    vi.mocked(listScripts).mockResolvedValue(['build/managed']);
    const stdout = new PassThrough();
    let output = '';
    stdout.on('data', (chunk: Buffer) => {
      output += chunk.toString();
    });

    await runAll(parameters, { cwd, dryRun: true, env, stdio: ['ignore', stdout, 'ignore'] });

    expect(output).toContain(`touch ${marker}`);
    expect(output).toContain('npm run build/package');
    await expect(fs.access(marker)).rejects.toThrow();
  });

  it('selects the package manager from the context environment', async () => {
    await fs.writeFile(path.join(cwd, 'package.json'), JSON.stringify({
      scripts: { 'build/package': 'echo package' },
    }));
    const stdout = new PassThrough();
    let output = '';
    stdout.on('data', (chunk: Buffer) => {
      output += chunk.toString();
    });

    await runAll(parameters, {
      cwd,
      dryRun: true,
      env: { npm_config_user_agent: 'yarn/4.0.0 node/v22.0.0' },
      stdio: ['ignore', stdout, 'ignore'],
    });

    expect(output).toContain('$ yarn run build/package');
  });

  it('rejects a failing package script', async () => {
    await fs.writeFile(path.join(cwd, 'package.json'), JSON.stringify({
      scripts: { 'build/fail': `${JSON.stringify(process.execPath)} -e "process.exit(3)"` },
    }));
    await expect(runAll(parameters, { cwd, env, stdio: 'ignore' })).rejects.toThrow('Script "build/fail" exited with code 3.');
  });

  it('rejects invalid package.json content', async () => {
    await fs.writeFile(path.join(cwd, 'package.json'), '{ invalid');
    await expect(runAll(parameters, { cwd, env })).rejects.toThrow(SyntaxError);
  });
});
