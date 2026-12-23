import { Options as ZXDefaultOptions, ProcessOutput, ProcessPromise } from "zx";
import { InputConfig } from "c12";
import { StdioOptions } from "node:child_process";
/**
 * Run an executable directly, in the same way a lefthook script uses `runner` and `args`.
 *
 * `runner` is the program, such as `node` or `bash`. `args` are its arguments.
 * Arguments passed to the managed-script CLI are appended after `args`.
 * The process is spawned directly, so the shell does not parse the arguments.
 */
export interface RunnerScript {
  /**
   * Arguments passed to {@link RunnerScript.runner}.
   */
  readonly args?: ReadonlyArray<string> | undefined;
  readonly run?: undefined;
  /**
   * Executable name or path. A multi-word command belongs in {@link RunnerScript.args}:
   * `{ runner: "go", args: ["run", "main.go"] }`.
   */
  readonly runner: string;
}
/**
 * A shell command string (shorthand for `{ run }`), a {@link ShellScript} or a direct {@link RunnerScript}.
 */
export type ScriptDefinition = RunnerScript | ShellScript | string;
/**
 * Run a shell command, in the same way as a lefthook `run`.
 * Arguments passed to the managed-script CLI are appended (shell-quoted).
 */
export interface ShellScript {
  readonly args?: undefined;
  readonly run: string;
  readonly runner?: undefined;
}
export interface UserConfig extends InputConfig<{
  readonly scripts?: Record<string, ScriptDefinition> | undefined;
}> {}
export interface CommandContext {
  /**
   * Command-line arguments passed to the script.
   */
  readonly cli: {
    color?: ColorMode | undefined;
    cwd?: string | undefined;
    dryRun?: boolean | undefined;
    logLevel?: LogLevel | undefined;
  };
  /**
   * Color mode used for status messages.
   */
  readonly color: ColorMode;
  /**
   * Current working directory of the script.
   */
  readonly cwd: string;
  /**
   * When `true`, the resolved command is printed instead of being executed.
   */
  readonly dryRun: boolean;
  /**
   * Environment variables available to the script.
   */
  readonly env: NodeJS.ProcessEnv;
  /**
   * Resolved log level used to filter status messages.
   */
  readonly logLevel: LogLevel;
  /**
   * Standard I/O configuration. Index `1` is used to write standard output (resolved command)
   * and index `2` to write status messages (stderr).
   *
   * @default 'inherit'
   */
  readonly stdio: StdioOptions;
}
export type ManagedScriptCommand = ManagedScriptCommand.RunAll | ManagedScriptCommand.RunScript;
export declare namespace ManagedScriptCommand {
  interface Base<TName extends string, TParameters extends object> {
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
  type Parameters<T extends Base<string, object>> = Omit<T, '_'>;
  interface RunAll extends Base<'RunAll', {
    parallel: boolean;
    scriptPrefix: string;
    separator: string;
    shell: ZXShell;
    stdio?: CommandContext['stdio'];
  }> {}
  interface RunScript extends Base<'RunScript', {
    scriptArgs?: ReadonlyArray<string>;
    scriptName: string | undefined;
  }> {}
}
export declare const ManagedScriptCommand: Readonly<{
  RunAll: (args: ManagedScriptCommand.Parameters<ManagedScriptCommand.RunAll>) => ManagedScriptCommand.RunAll;
  RunScript: (args: ManagedScriptCommand.Parameters<ManagedScriptCommand.RunScript>) => ManagedScriptCommand.RunScript;
}>;
type ColorMode = 'always' | 'auto' | 'never';
type LogLevel = 'debug' | 'error' | 'info' | 'silent' | 'warn';
/**
 * Default ZX options for the managed script environment.
 */
export declare const defaults: Partial<ZXOptions>;
/**
 * Determines if the current environment is a CI (Continuous Integration) environment.
 * Checks the `CI` and `CONTINUOUS_INTEGRATION` environment variables to determine if the current environment is a CI environment.
 *
 * @example
 * ```ts
 * const ci = isCI();
 * ```
 * @returns `true` if the current environment is a CI environment, otherwise `false`
 */
export declare const isCI: () => boolean;
export interface CreateZXOptions {
  /**
   * Working directory for spawned commands. Defaults to `MANAGED_SCRIPT_CWD`, then `process.cwd()`.
   */
  readonly cwd?: string | undefined;
  /**
   * Environment variables passed to spawned commands. Merged over `process.env`.
   */
  readonly env?: NodeJS.ProcessEnv | undefined;
  /**
   * Log level used to derive zx `verbose` / `quiet` and command instrumentation.
   * Defaults to `MANAGED_SCRIPT_LOGLEVEL`, then `info`.
   */
  readonly logLevel?: CommandContext['logLevel'] | undefined;
  /**
   * Standard I/O used to write instrumented command logs (index `1` for command lines and output, index `2` for the rest).
   */
  readonly stdio?: StdioOptions | undefined;
}
/**
 * Creates a zx `$` preset configured from managed-script context and environment variables.
 *
 * @param options
 */
export declare function zx(options?: CreateZXOptions): ZXShell;
/**
 * Default `$` preset for scripts launched by managed-script.
 * Reads `MANAGED_SCRIPT_*` from the process environment at import time.
 *
 * @example
 * ```ts
 * import { $ } from '@w5s/managed-script/zx';
 * await $`echo Hello, world!`;
 * ```
 */
export declare const $: ZXShell;
export interface ZXOptions extends ZXDefaultOptions {
  /**
   *
   */
  logLevel?: LogLevel | undefined;
}
/**
 * @namespace
 */
export declare const ZXOptions: {
  create(options: Partial<ZXOptions>): Partial<ZXOptions>;
};
/**
 * Shell interface with some extensions
 */
export interface ZXShell<S = false, R = S extends true ? ProcessOutput : ProcessPromise> {
  (pieces: TemplateStringsArray, ...args: Array<any>): R;
  <O extends Partial<ZXOptions> = Partial<ZXOptions>, R = O extends {
    sync: true;
  } ? ZXShell<true> : ZXShell>(opts: O): R;
  sync: {
    (pieces: TemplateStringsArray, ...args: Array<any>): ProcessOutput;
    (opts: Partial<Omit<ZXOptions, 'sync'>>): ZXShell<true>;
  };
}
export type { StdioOptions, ZXDefaultOptions };