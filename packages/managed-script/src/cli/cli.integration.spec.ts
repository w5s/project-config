import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const packageDir = fileURLToPath(new URL('../..', import.meta.url));
const cli = path.join(packageDir, 'dist/cli.js');
let cwd: string;

const echo = { args: ['echo.cjs'], runner: process.execPath };

beforeAll(() => {
  mkdirSync(path.join(packageDir, '.temp'), { recursive: true });
  cwd = mkdtempSync(path.join(packageDir, '.temp', 'cli-test-'));
  writeFileSync(path.join(cwd, 'echo.cjs'), 'console.log("RESULT:" + JSON.stringify({name: process.env.MANAGED_SCRIPT_NAME, args: process.argv.slice(2)}));\n');
  writeFileSync(path.join(cwd, 'package.json'), JSON.stringify({
    'managed-script': {
      scripts: {
        'build': echo,
        'fail': { args: ['-e', 'process.exit(7)'], runner: process.execPath },
        'nested': { args: ['exec', 'managed-script', 'build', '--'], runner: 'pnpm' },
        'nested-script': { args: ['run', 'build', '--'], runner: 'npm' },
        'override': echo,
        'shell': `${JSON.stringify(process.execPath)} echo.cjs`,
      },
    },
    'name': 'managed-script-cli-test',
    'scripts': {
      'build': 'managed-script',
      'explicit': 'managed-script build --',
      'fail': 'managed-script',
      'nested': 'managed-script',
      'nested-script': 'managed-script',
      'npm-exec': 'npm exec -- managed-script build --',
      'override': 'managed-script',
      'override!': `${JSON.stringify(process.execPath)} echo.cjs`,
      'pnpm-exec': 'pnpm exec managed-script build --',
      'shell': 'managed-script',
    },
    'version': '1.0.0',
  }));
});

afterAll(() => {
  if (cwd != null) rmSync(cwd, { force: true, recursive: true });
});

function expectResult(result: ReturnType<typeof run>, name: string, args: Array<string>) {
  if (result.status !== 0) throw new Error(`Command failed:\n${result.stdout}\n${result.stderr}`);
  expect(result.status).toBe(0);
  const output = result.stdout.split('\n').find((line) => line.startsWith('RESULT:'));
  if (output == null) throw new Error(`Missing result:\n${result.stdout}\n${result.stderr}`);
  expect(JSON.parse(output.slice('RESULT:'.length))).toEqual({ args, name });
}

function run(command: string, args: Array<string>, env: NodeJS.ProcessEnv = {}) {
  const result = spawnSync(command, args, {
    cwd,
    encoding: 'utf8',
    env: { ...process.env, MANAGED_SCRIPT_CWD: cwd, ...env },
  });
  if (result.error != null) throw result.error;
  return result;
}

describe.each(['npm', 'pnpm'])('%s integration', (manager) => {
  function runScript(name: string, args: Array<string> = []) {
    return run(manager, ['run', name, ...(manager === 'npm' && args.length > 0 ? ['--'] : []), ...args]);
  }

  it('resolves the lifecycle name without arguments', () => {
    expectResult(runScript('build'), 'build', []);
  });

  it('forwards positional arguments, flags, separators, and quoted values unchanged', () => {
    const args = ['other', '--help', '--dry-run', '--cwd', 'hello world', "it's", '', '--', '--version'];
    expectResult(runScript('build', args), 'build', args);
    expectResult(runScript('build', ['--help']), 'build', ['--help']);
  });

  it('forwards arguments to shell commands and overrides', () => {
    const args = ['hello world', '--help', "it's"];
    expectResult(runScript('shell', args), 'shell', args);
    expectResult(runScript('override', args), 'override', args);
  });

  it('preserves explicit package-script syntax', () => {
    const args = ['positional', '--help', 'hello world'];
    expectResult(runScript('explicit', args), 'build', args);
  });

  it('preserves direct package-manager exec and its own options', () => {
    const prefix = manager === 'npm' ? ['exec', '--', 'managed-script'] : ['exec', 'managed-script'];
    const env = { npm_lifecycle_event: 'outer', npm_lifecycle_script: 'other-command' };
    expectResult(run(manager, [...prefix, 'build', '--', '--help', 'hello world'], env), 'build', ['--help', 'hello world']);
    const dryRun = run(manager, [...prefix, 'build', '--dry-run'], env);
    expect(dryRun.status).toBe(0);
    expect(dryRun.stdout).toContain('echo.cjs');
    expect(dryRun.stdout).not.toContain('RESULT:');
  });

  it('preserves package-manager exec inside a package script', () => {
    expectResult(runScript('npm-exec', ['--help']), 'build', ['--help']);
    expectResult(runScript('pnpm-exec', ['--help']), 'build', ['--help']);
  });

  it('distinguishes nested exec from a new package script', () => {
    expectResult(runScript('nested', ['--help']), 'build', ['--help']);
    expectResult(runScript('nested-script', ['--help']), 'build', ['--help']);
  });

  it('reports a failing configured command', () => {
    const result = runScript('fail', ['argument']);
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('Script "fail" exited with code 7.');
  });
});

it('preserves direct CLI usage in a lifecycle environment', () => {
  const env = { npm_lifecycle_event: 'outer', npm_lifecycle_script: 'another-command' };
  expectResult(run(process.execPath, [cli, 'build', '--', '--help'], env), 'build', ['--help']);
});
