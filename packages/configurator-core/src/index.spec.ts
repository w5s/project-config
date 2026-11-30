import { describe, expect, it } from 'vitest';

import * as Module from './index.js';

describe('index', () => {
  it('exports', () => {
    expect(new Set(Object.keys(Module))).toEqual(
      new Set([
        'block',
        'blockSync',
        // Public API
        'directory',
        'directorySync',
        'file',
        'fileSync',
        'ignoreFile',
        'ignoreFileSync',
        'isConfigPresent',
        'isConfigPresentSync',
        'json',
        'jsonSync',
        'meta',
        'template',
        'templateSync',
        'toolVersions',
        'toolVersionsSync',
        'yaml',
        'yamlSync',
        'yarnConfig',
        'yarnConfigSync',
        'yarnVersion',
        'yarnVersionSync',
      ]),
    );
  });
});
