import type { StdioOptions } from 'node:child_process';

import type { ManagedScriptCommand } from '../type.js';
import type { ZXShell } from '../zx/ZXShell.js';

import { execute } from './execute.js';

export interface RunAllOptions {
  readonly parallel?: boolean;
  readonly stdio?: StdioOptions;
}

/**
 * Runs scripts matching the prefix and separator from configuration and package.json.
 *
 * @param shell
 */
export function runAll(shell: ZXShell) {
  return (scriptPrefix: string, separator: string, { parallel = true, stdio }: RunAllOptions = {}): Promise<void> =>
    execute<ManagedScriptCommand.RunAll>({
      _: 'RunAll',
      ...(stdio == null ? {} : { context: { stdio } }),
      parameters: { parallel, scriptPrefix, separator, shell, ...(stdio == null ? {} : { stdio }) },
    });
}
