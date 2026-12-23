import type { ExecuteCommand } from './execute.js';

import { ManagedScriptCommand } from '../type.js';
import { execute } from './execute.js';

export async function runScript(parameters: ExecuteCommand<ManagedScriptCommand.RunScript>['parameters'], context?: ExecuteCommand<ManagedScriptCommand.RunScript>['context']) {
  return execute({
    _: 'RunScript',
    context: context ?? {},
    parameters,
  });
}
