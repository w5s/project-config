import type { ManagedScriptCommand } from '../type.js';

import { execute, type ExecuteCommand } from './execute.js';

/**
 * Runs scripts matching the prefix and separator from configuration and package.json.
 *
 * @param parameters
 * @param context
 */
export async function runAll(parameters: ExecuteCommand<ManagedScriptCommand.RunAll>['parameters'], context?: ExecuteCommand<ManagedScriptCommand.RunAll>['context']): Promise<void> {
  return execute<ManagedScriptCommand.RunAll>({
    _: 'RunAll',
    context: context ?? {},
    parameters,
  });
}
