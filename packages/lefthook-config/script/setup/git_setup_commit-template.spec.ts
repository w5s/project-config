import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, symlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import {
  packageRoot,
  restrictedPathEnv,
  runShellSync,
  withTempDirSync,
} from '../lib/testing.js';

const script = path.join(packageRoot, 'script/setup.sh');
const lefthook = path.join(packageRoot, 'node_modules/.bin/lefthook');

function git(cwd: string, ...args: Array<string>) {
  return execFileSync('git', args, {
    cwd,
    encoding: 'utf8',
    env: {
      ...restrictedPathEnv,
      GIT_CONFIG_GLOBAL: '/dev/null',
      GIT_CONFIG_NOSYSTEM: '1',
    },
  }).trim();
}

function initRepo(tempDir: string) {
  git(tempDir, '-c', 'init.templateDir=', 'init', '--quiet');
}

describe('gitmessage setup', () => {
  it('skips configuration when disabled and respects the log level', () => {
    withTempDirSync((tempDir) => {
      initRepo(tempDir);
      writeFileSync(path.join(tempDir, '.gitmessage'), 'template\n');
      git(tempDir, 'config', '--local', 'commit.template', 'existing');

      for (const logLevel of ['info', 'warn']) {
        const result = runShellSync([script], {
          cwd: tempDir,
          env: {
            ...restrictedPathEnv,
            LEFTHOOK_GITMESSAGE_ENABLED: 'false',
            LEFTHOOK_LOG_LEVEL: logLevel,
          },
        });

        expect(result.status).toBe(0);
        expect(result.stdout).toBe(
          logLevel === 'info'
            ? 'Info: [@w5s/lefthook-config] gitmessage disabled via LEFTHOOK_GITMESSAGE_ENABLED\n'
            : '',
        );
        expect(result.stderr).toBe('');
      }
      expect(git(tempDir, 'config', '--local', 'commit.template')).toBe('existing');
    });
  });

  it('leaves existing configuration unchanged when the root template is absent', () => {
    withTempDirSync((tempDir) => {
      initRepo(tempDir);
      git(tempDir, 'config', '--local', 'commit.template', 'existing');
      const nested = path.join(tempDir, 'nested');
      mkdirSync(nested);
      writeFileSync(path.join(nested, '.gitmessage'), 'not the root template\n');

      const result = runShellSync([script], { cwd: nested, env: restrictedPathEnv });

      expect(result.status).toBe(0);
      expect(result.stdout).toContain('(skip) no .gitmessage found');
      expect(git(tempDir, 'config', '--local', 'commit.template')).toBe('existing');
    });
  });

  it('configures the root template when run from a subdirectory', () => {
    withTempDirSync((tempDir) => {
      initRepo(tempDir);
      writeFileSync(path.join(tempDir, '.gitmessage'), 'template\n');
      git(tempDir, 'config', '--local', 'commit.template', 'existing');
      const nested = path.join(tempDir, 'nested');
      mkdirSync(nested);

      const result = runShellSync([script], { cwd: nested, env: restrictedPathEnv });

      expect(result.status).toBe(0);
      expect(result.stdout).toContain('commit template configured from .gitmessage');
      expect(git(tempDir, 'config', '--local', 'commit.template')).toBe('.gitmessage');
    });
  });

  it('reports git configuration failures', () => {
    withTempDirSync((tempDir) => {
      initRepo(tempDir);
      writeFileSync(path.join(tempDir, '.gitmessage'), 'template\n');
      writeFileSync(path.join(tempDir, '.git/config.lock'), '');

      const result = runShellSync([script], { cwd: tempDir, env: restrictedPathEnv });

      expect(result.status).not.toBe(0);
      expect(result.stderr).toContain('could not lock config file');
      expect(result.stdout).not.toContain('commit template configured');
    });
  });

  it.each(['post-checkout', 'post-merge'])(
    'runs through the default preset for %s',
    (hook) => {
      withTempDirSync((tempDir) => {
        initRepo(tempDir);
        writeFileSync(path.join(tempDir, '.gitmessage'), 'template\n');
        writeFileSync(
          path.join(tempDir, 'lefthook.yml'),
          'extends:\n  - node_modules/@w5s/lefthook-config/default.yml\n',
        );
        const scope = path.join(tempDir, 'node_modules/@w5s');
        mkdirSync(scope, { recursive: true });
        symlinkSync(packageRoot, path.join(scope, 'lefthook-config'), 'dir');

        const result = spawnSync(lefthook, ['run', hook], {
          cwd: tempDir,
          encoding: 'utf8',
          env: {
            ...process.env,
            LEFTHOOK_GITMESSAGE_ENABLED: 'true',
          },
        });

        expect(result.status).toBe(0);
        expect(git(tempDir, 'config', '--local', 'commit.template')).toBe('.gitmessage');
      });
    },
  );
});
