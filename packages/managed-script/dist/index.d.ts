import { CommandContext, ManagedScriptCommand, RunnerScript as RunnerScript$1, ScriptDefinition, ShellScript as ShellScript$1, StdioOptions, UserConfig, ZXShell } from "./ZXShell-44faa636.js";
import { StdioOptions as StdioOptions$1 } from "node:child_process";
/**
 * Define the configuration for the managed script.
 *
 * @example
 * ```ts
 * // managed-script.config.ts or @acme/managed-script-config/index.ts
 * export default defineConfig({
 *   // your configuration here
 * });
 * ```
 */
export declare const defineConfig: import("c12").DefineConfig<UserConfig, import("c12").ConfigLayerMeta>;
export interface ResolvedConfig {
  readonly scripts: Record<string, ResolvedConfig.Script>;
}
export declare namespace ResolvedConfig {
  /**
   * Direct executable invocation. Extra CLI arguments are appended to {@link args}.
   */
  export interface RunnerScript extends Origin {
    readonly args: ReadonlyArray<string>;
    readonly run?: undefined;
    readonly runner: string;
  }
  export type Script = RunnerScript | ShellScript;
  /**
   * Shell command. Extra CLI arguments are appended to the command string.
   */
  export interface ShellScript extends Origin {
    readonly args?: undefined;
    readonly run: string;
    readonly runner?: undefined;
  }
  interface Origin {
    /**
     * Directory of the configuration file that defined this script.
     */
    readonly configDir: string | undefined;
    /**
     * File path of the configuration file that defined this script.
     */
    readonly configFile: string | undefined;
  }
  export {};
}
interface RunAllOptions {
  readonly parallel?: boolean;
  readonly stdio?: StdioOptions$1;
}
/**
 * Runs scripts matching the prefix and separator from configuration and package.json.
 *
 * @param shell
 */
declare function runAll(shell: ZXShell): (scriptPrefix: string, separator: string, { parallel, stdio }?: RunAllOptions) => Promise<void>;
type ExecuteCommand<T extends ManagedScriptCommand> = Omit<T, 'context'> & {
  context?: Partial<T['context']>;
};
type ExecuteCommandParameters<T extends ManagedScriptCommand> = Omit<ExecuteCommand<T>, '_'>;
declare function runScript(options: ExecuteCommandParameters<ManagedScriptCommand.RunScript>): Promise<number | void>;
/**
 * @namespace
 */
export declare const ManagedScript: Readonly<{
  runAll: typeof runAll;
  runScript: typeof runScript;
}>;
/**
 * Enum for managed script environment variables.
 *
 * @enum
 */
export declare const ManagedScriptEnv: Readonly<{
  /**
   * The color mode used for messages.
   */
  Color: "MANAGED_SCRIPT_COLOR";
  /**
   * The directory where the managed script configuration is located.
   */
  ConfigDir: "MANAGED_SCRIPT_CONFIG_DIR";
  /**
   * The file where the managed script configuration is located.
   */
  ConfigFile: "MANAGED_SCRIPT_CONFIG_FILE";
  /**
   * The invocation directory used to resolve configuration and spawn the script.
   */
  Cwd: "MANAGED_SCRIPT_CWD";
  /**
   * The resolved log level.
   */
  LogLevel: "MANAGED_SCRIPT_LOGLEVEL";
  /**
   * The name of the managed script.
   */
  Name: "MANAGED_SCRIPT_NAME";
}>;
export type ManagedScriptEnv = typeof ManagedScriptEnv[keyof typeof ManagedScriptEnv];
/**
 * Merge two managed-script configs using the same heuristic as Vite and Vitest:
 * later values win, plain objects merge recursively, and arrays concatenate.
 *
 * @param defaults
 * @param overrides
 * @example
 * ```ts
 * export default defineConfig(mergeConfig(
 *   { scripts: { build: 'echo base', test: 'echo test' } },
 *   { scripts: { build: 'echo override' } },
 * ));
 * ```
 */
export declare function mergeConfig(defaults: UserConfig, overrides: UserConfig): UserConfig;
export declare const meta: Readonly<{
  binaryLabel: "W5S Managed Script";
  binaryName: "managed-script";
  binaryVersion: string;
  buildNumber: 1;
  name: string;
  version: string;
}>;
export { CommandContext, ManagedScriptCommand, RunnerScript$1 as RunnerScript, ScriptDefinition, ShellScript$1 as ShellScript, type StdioOptions, UserConfig };