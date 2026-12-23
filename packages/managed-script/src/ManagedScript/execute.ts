import type { ManagedScriptCommand } from '../type.js';

import { defaultContext } from './defaultContext.js';
import { RunAll } from './handler/RunAll.js';
import { RunScript } from './handler/RunScript.js';

const handlers = {
  RunAll,
  RunScript,
} satisfies {
  [K in ManagedScriptCommand['_']]: (command: Extract<ManagedScriptCommand, { _: K }>) => Promise<unknown>;
};

export type ExecuteCommand<T extends ManagedScriptCommand> = Omit<T, 'context'> & {
  context?: Partial<T['context']>;
};

export type ExecuteCommandParameters<T extends ManagedScriptCommand> = Omit<ExecuteCommand<T>, '_'>;

/**
 * Dispatch the command to the appropriate handler based on its type.
 *
 * @param command
 */
export async function execute<T extends ManagedScriptCommand>(command: ExecuteCommand<T>): Promise<Awaited<ReturnType<typeof handlers[T['_']]>>> {
  const context = defaultContext(command.context);
  // @ts-expect-error The handler and command are correlated by their discriminant.
  return handlers[command._]({ ...command, context });
}
