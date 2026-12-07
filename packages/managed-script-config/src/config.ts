import { defineConfig, type UserConfig } from '@w5s/managed-script';
import path from 'node:path';

import { npmRunAllSeparator } from './internal/npmRunAll.js';

const configDir = new URL('.', import.meta.url).pathname;

const scriptDir = (...parts: Array<string>) => path.join(configDir, 'script', ...parts);

export const config: UserConfig = defineConfig({
  scripts: {
    [`prepare${npmRunAllSeparator}gitmodules`]: {
      args: [scriptDir('prepare', 'gitmodules.js')],
      runner: 'node',
    },
    [`prepare${npmRunAllSeparator}lefthook`]: {
      args: [scriptDir('prepare', 'lefthook.js')],
      runner: 'node',
    },
    [`prepare${npmRunAllSeparator}skills`]: {
      args: [scriptDir('prepare', 'skills.js')],
      runner: 'node',
    },
    build: {
      args: [scriptDir('build.js')],
      runner: 'node',
    },
    clean: {
      args: [scriptDir('clean.js')],
      runner: 'node',
    },
    format: {
      args: [scriptDir('format.js')],
      runner: 'node',
    },
    lint: {
      args: [scriptDir('lint.js')],
      runner: 'node',
    },
    prepare: {
      args: [scriptDir('prepare.js')],
      runner: 'node',
    },
    rescue: {
      args: [scriptDir('rescue.js')],
      runner: 'node',
    },
    test: {
      args: [scriptDir('test.js')],
      runner: 'node',
    },
    typecheck: {
      args: [scriptDir('typecheck.js')],
      runner: 'node',
    },
  },
});
