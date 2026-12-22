import { ManagedScript, ManagedScriptEnv } from '@w5s/managed-script';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import npmRunAllTasks from 'npm-run-all2';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { detectAgent } from './detectAgent.js';
import { managedScriptRunAll } from './managedScriptRunAll.js';

vi.mock('@w5s/managed-script', () => ({
  ManagedScript: { listScripts: vi.fn() },
  ManagedScriptEnv: { LogLevel: 'MANAGED_SCRIPT_LOGLEVEL', Name: 'MANAGED_SCRIPT_NAME' },
}));
vi.mock('./detectAgent.js', () => ({
  detectAgent: vi.fn(),
}));
vi.mock('npm-run-all2', () => ({
  default: vi.fn(async () => undefined),
}));

describe(managedScriptRunAll, () => {
  let cwd: string;
  let cwdSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    vi.clearAllMocks();
    cwd = await fs.mkdtemp(path.join(os.tmpdir(), 'managed-script-run-all-'));
    cwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(cwd);
    vi.mocked(ManagedScript.listScripts).mockResolvedValue([]);
    vi.mocked(detectAgent).mockResolvedValue('npm');
  });

  afterEach(async () => {
    cwdSpy.mockRestore();
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    await fs.rm(cwd, { force: true, recursive: true });
  });

  it('runs matching configured scripts once and includes package-only scripts', async () => {
    await fs.writeFile(
      path.join(cwd, 'package.json'),
      JSON.stringify({
        scripts: {
          'build/package': 'echo package only',
          'build/shared': 'echo package',
          'build/shared!': 'echo override',
          'test/other': 'echo other',
        },
      }),
    );
    vi.mocked(ManagedScript.listScripts).mockResolvedValue(['build/shared', 'build/configured']);
    const shell = vi.fn(async () => undefined);

    // @ts-expect-error minimal shell stub for testing purposes
    await managedScriptRunAll(shell)('build', '/');

    expect(shell).toHaveBeenCalledTimes(2);
    expect(shell).toHaveBeenCalledWith(expect.anything(), 'build/shared');
    expect(shell).toHaveBeenCalledWith(expect.anything(), 'build/configured');
    expect(npmRunAllTasks).toHaveBeenCalledExactlyOnceWith('build/package', expect.objectContaining({ npmPath: 'npm', parallel: true }));
  });

  it('runs matching tasks concurrently by default', async () => {
    await fs.writeFile(
      path.join(cwd, 'package.json'),
      JSON.stringify({ scripts: { 'build/package': 'echo package' } }),
    );
    vi.mocked(ManagedScript.listScripts).mockResolvedValue(['build/configured']);
    const { promise: gate, resolve: release } = Promise.withResolvers<undefined>();
    let started = 0;
    const shell = vi.fn(async () => {
      started++;
      await gate;
    });
    vi.mocked(npmRunAllTasks).mockImplementation(async () => {
      started++;
      await gate;
      return null;
    });

    // @ts-expect-error minimal shell stub for testing purposes
    const execution = managedScriptRunAll(shell)('build', '/');
    await vi.waitFor(() => expect(started).toBe(2));
    release(undefined);
    await execution;
  });

  it('runs tasks sequentially when parallel is false', async () => {
    await fs.writeFile(
      path.join(cwd, 'package.json'),
      JSON.stringify({ scripts: { 'build/package': 'echo package' } }),
    );
    vi.mocked(ManagedScript.listScripts).mockResolvedValue(['build/configured']);
    const order: Array<string> = [];
    const shell = vi.fn(async (_strings: TemplateStringsArray, ...values: Array<string>) => {
      order.push(`managed:${values[0]}`);
    });
    vi.mocked(npmRunAllTasks).mockImplementation(async (pattern) => {
      order.push(`package:${pattern}`);
      return null;
    });

    // @ts-expect-error minimal shell stub for testing purposes
    await managedScriptRunAll(shell)('build', '/', { parallel: false });

    expect(order).toEqual(['managed:build/configured', 'package:build/package']);
  });

  it('skips and warns when the active managed script matches', async () => {
    await fs.writeFile(
      path.join(cwd, 'package.json'),
      JSON.stringify({ scripts: { 'build/active': 'echo package', 'build/active!': 'echo override' } }),
    );
    vi.mocked(ManagedScript.listScripts).mockResolvedValue(['build/active']);
    vi.stubEnv(ManagedScriptEnv.Name, 'build/active');
    vi.stubEnv(ManagedScriptEnv.LogLevel, 'info');
    const stderrWrite = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);
    const shell = vi.fn(async () => undefined);

    // @ts-expect-error minimal shell stub for testing purposes
    await managedScriptRunAll(shell)('build', '/');

    expect(shell).not.toHaveBeenCalled();
    expect(npmRunAllTasks).not.toHaveBeenCalled();
    expect(stderrWrite).toHaveBeenCalledWith(
      'managed-script: warning: Skipping active script "build/active" to prevent recursion.\n',
    );
    stderrWrite.mockRestore();
  });

  it('surfaces invalid package.json content', async () => {
    await fs.writeFile(path.join(cwd, 'package.json'), '{ invalid');
    const shell = vi.fn(async () => undefined);
    // @ts-expect-error minimal shell stub for testing purposes
    await expect(managedScriptRunAll(shell)('build', '/')).rejects.toThrow(SyntaxError);
  });
});
