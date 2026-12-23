import type { CommandContext } from './CommandContext.js';

export type ManagedScriptCommand =
  | ManagedScriptCommand.RunAll
  | ManagedScriptCommand.RunScript;

export namespace ManagedScriptCommand {
  export interface Base<TName extends string, TParameters extends object> {
    /**
     * Name of the command.
     */
    readonly _: TName;

    /**
     * Context in which the command is executed.
     */
    readonly context: CommandContext;

    /**
     * Parameters provided to the command.
     */
    readonly parameters: Readonly<TParameters>;
  }

  export type Parameters<T extends Base<string, object>> = Omit<T, '_'>;

  export interface RunAll extends Base<'RunAll', {
    /**
     * Whether to run the scripts in parallel.
     */
    parallel?: boolean;

    /**
     * Prefix of the scripts to run.
     */
    scriptPrefix: string;

    /**
     * Separator between the script prefix and the rest of the script name.
     *
     * @example "/" or ":"
     */
    scriptSeparator: string;
  }> {}

  export interface RunScript extends Base<'RunScript', {
    /**
     * Arguments to pass to the script.
     */
    scriptArgs?: ReadonlyArray<string>;

    /**
     * Name of the script to run.
     */
    scriptName: string | undefined;
  }> {}
}

export const ManagedScriptCommand = Object.freeze({
  RunAll: (args: ManagedScriptCommand.Parameters<ManagedScriptCommand.RunAll>): ManagedScriptCommand.RunAll => ({
    _: 'RunAll' as const,
    ...args,
  }),
  RunScript: (args: ManagedScriptCommand.Parameters<ManagedScriptCommand.RunScript>): ManagedScriptCommand.RunScript => ({
    _: 'RunScript' as const,
    ...args,
  }),
});
