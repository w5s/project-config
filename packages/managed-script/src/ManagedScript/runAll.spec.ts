import type { Buffer } from 'node:buffer';

import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { PassThrough } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ManagedScriptEnv } from '../ManagedScriptEnv.js';
import { zx } from '../zx/zx.js';
import { execute } from './execute.js';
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
    vi.spyOn(process, 'cwd').mockReturnValue(cwd);
    vi.stubEnv('npm_config_user_agent', 'npm/10.0.0 node/v22.0.0');
    vi.stubEnv(ManagedScriptEnv.Name, '');
    vi.stubEnv(ManagedScriptEnv.LogLevel, 'info');
    vi.mocked(listScripts).mockResolvedValue([]);
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    await fs.rm(cwd, { force: true, recursive: true });
  });

  it('runs configured names once and package-only names through the package manager', async () => {
    await fs.writeFile(path.join(cwd, 'package.json'), JSON.stringify({
      scripts: {
        'build/package': 'echo package',
        'build/shared': 'echo package',
        'build/shared!': 'echo override',
      },
    }));
    vi.mocked(listScripts).mockResolvedValue(['build/shared', 'build/configured']);
    const taskShell = vi.fn(async (_strings: TemplateStringsArray, ..._values: Array<Array<string> | string>) => undefined);
    const shell = vi.fn((_strings: TemplateStringsArray, ...values: Array<Array<string> | string>) => taskShell(_strings, ...values));

    // @ts-expect-error minimal shell stub for testing purposes
    await runAll(shell)('build', '/');

    expect(taskShell).toHaveBeenCalledTimes(3);
    expect(taskShell).toHaveBeenCalledWith(expect.anything(), 'build/shared');
    expect(taskShell).toHaveBeenCalledWith(expect.anything(), 'build/configured');
    expect(taskShell).toHaveBeenCalledWith(expect.anything(), 'npm', ['run', 'build/package']);
  });

  it('runs matching tasks concurrently by default and sequentially when requested', async () => {
    vi.mocked(listScripts).mockResolvedValue(['build/one', 'build/two']);
    const { promise: gate, resolve: release } = Promise.withResolvers<undefined>();
    let started = 0;
    const taskShell = vi.fn(async (_strings: TemplateStringsArray, ..._values: Array<string>) => {
      started++;
      await gate;
    });
    const shell = vi.fn((_strings: TemplateStringsArray, ...values: Array<string>) => taskShell(_strings, ...values));

    // @ts-expect-error minimal shell stub for testing purposes
    const execution = runAll(shell)('build', '/');
    await vi.waitFor(() => expect(started).toBe(2));
    release(undefined);
    await execution;

    const order: Array<string> = [];
    taskShell.mockImplementation(async (_strings, name) => {
      order.push(name);
    });
    // @ts-expect-error minimal shell stub for testing purposes
    await runAll(shell)('build', '/', { parallel: false });
    expect(order).toEqual(['build/one', 'build/two']);
  });

  it('stops sequential execution when a task fails', async () => {
    vi.mocked(listScripts).mockResolvedValue(['build/one', 'build/two']);
    const taskShell = vi.fn(async () => {
      throw new Error('task failed');
    });
    const shell = vi.fn(() => taskShell());

    // @ts-expect-error minimal shell stub for testing purposes
    await expect(runAll(shell)('build', '/', { parallel: false })).rejects.toThrow('task failed');
    expect(taskShell).toHaveBeenCalledOnce();
  });

  it('writes the recursion warning to the configured stderr', async () => {
    await fs.writeFile(path.join(cwd, 'package.json'), JSON.stringify({
      scripts: { 'build/active': 'echo package', 'build/active!': 'echo override' },
    }));
    vi.mocked(listScripts).mockResolvedValue(['build/active']);
    vi.stubEnv(ManagedScriptEnv.Name, 'build/active');
    const stderr = new PassThrough();
    let output = '';
    stderr.on('data', (chunk: Buffer) => {
      output += chunk.toString();
    });
    const shell = vi.fn();

    // @ts-expect-error minimal shell stub for testing purposes
    await runAll(shell)('build', '/', { stdio: ['ignore', 'ignore', stderr] });

    expect(shell).not.toHaveBeenCalled();
    expect(output).toContain('Skipping active script "build/active" to prevent recursion.');
  });

  it('runs package scripts directly with the requested child stdio', async () => {
    await fs.writeFile(path.join(cwd, 'package.json'), JSON.stringify({
      scripts: { 'build/with space': `${JSON.stringify(process.execPath)} -e "console.log('child-output')"` },
    }));
    const outputPath = path.join(cwd, 'output.txt');
    const output = await fs.open(outputPath, 'w');
    try {
      const shell = zx({ cwd, logLevel: 'silent' });
      await runAll(shell)('build', '/', { stdio: ['ignore', output.fd, output.fd] });
    } finally {
      await output.close();
    }

    expect(await fs.readFile(outputPath, 'utf8')).toContain('child-output');
  });

  it('routes shell command logs through the requested stdio', async () => {
    await fs.writeFile(path.join(cwd, 'package.json'), JSON.stringify({
      scripts: { 'build/package': `${JSON.stringify(process.execPath)} -e "console.log('child-output')"` },
    }));
    const inheritedLog = new PassThrough();
    let output = '';
    inheritedLog.on('data', (chunk: Buffer) => {
      output += chunk.toString();
    });
    const shell = zx({ cwd, logLevel: 'info', stdio: ['ignore', inheritedLog, inheritedLog] });

    await runAll(shell)('build', '/', { stdio: 'ignore' });

    expect(output).toBe('');
  });

  it('runs configured overrides and package-only scripts using the same stdio', async () => {
    const node = JSON.stringify(process.execPath);
    await fs.writeFile(path.join(cwd, 'package.json'), JSON.stringify({
      'managed-script': {
        scripts: { 'build/shared': `${node} -e "console.log('configured-output')"` },
      },
      'scripts': {
        'build/package': `${node} -e "console.log('package-output')"`,
        'build/shared': 'managed-script',
        'build/shared!': `${node} -e "console.log('override-output')"`,
      },
    }));
    vi.mocked(listScripts).mockResolvedValue(['build/shared']);
    vi.stubEnv(ManagedScriptEnv.Cwd, cwd);
    const bin = path.join(cwd, 'node_modules', '.bin');
    await fs.mkdir(bin, { recursive: true });
    await fs.symlink(fileURLToPath(new URL('../../dist/cli.js', import.meta.url)), path.join(bin, 'managed-script'));
    const outputPath = path.join(cwd, 'output.txt');
    const output = await fs.open(outputPath, 'w');
    try {
      await runAll(zx({ cwd, logLevel: 'silent' }))('build', '/', {
        parallel: false,
        stdio: ['ignore', output.fd, output.fd],
      });
    } finally {
      await output.close();
    }

    const result = await fs.readFile(outputPath, 'utf8');
    expect(result).toContain('override-output');
    expect(result).toContain('package-output');
    expect(result).not.toContain('configured-output');
  });

  it('rejects invalid package.json content', async () => {
    await fs.writeFile(path.join(cwd, 'package.json'), '{ invalid');
    const shell = zx({ cwd });
    await expect(runAll(shell)('build', '/')).rejects.toThrow(SyntaxError);
  });

  it('uses the command context when dispatching RunAll', async () => {
    const shell = zx({ cwd });
    await execute({
      _: 'RunAll',
      context: { cwd, env: {} },
      parameters: { parallel: true, scriptPrefix: 'build', separator: '/', shell },
    });

    expect(listScripts).toHaveBeenCalledWith({ cwd });
  });
});
