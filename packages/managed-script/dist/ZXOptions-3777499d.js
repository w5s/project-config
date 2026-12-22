import { stripVTControlCharacters } from "node:util";
import { chalk, log } from "zx";
import { Writable } from "node:stream";
// src/internal/Stdio.ts
function createSink() {
	return new Writable({ write(_chunk, _encoding, callback) {
		callback();
	} });
}
function resolveEntry(entry, fd) {
	const parent = fd === 1 ? process.stdout : process.stderr;
	if (entry === "inherit" || entry === fd) return parent;
	return typeof entry === "object" && entry != null && "write" in entry && typeof entry.write === "function" ? entry : createSink();
}
/**
* Helpers for Node.js {@link StdioOptions}
*
* @namespace
*/
const Stdio = { 
/**
* Resolve the writable streams (stdout is index 1, stderr is index 2) described by `stdio`.
*
* @param stdio
*/
resolve(stdio) {
	return typeof stdio === "string" ? {
		stderr: resolveEntry(stdio, 2),
		stdout: resolveEntry(stdio, 1)
	} : {
		stderr: resolveEntry(stdio[2], 2),
		stdout: resolveEntry(stdio[1], 1)
	};
} };
// src/ManagedScriptEnv.ts
/**
* Enum for managed script environment variables.
*
* @enum
*/
const ManagedScriptEnv = Object.freeze({
	/**
	* The color mode used for messages.
	*/
	Color: "MANAGED_SCRIPT_COLOR",
	/**
	* The directory where the managed script configuration is located.
	*/
	ConfigDir: "MANAGED_SCRIPT_CONFIG_DIR",
	/**
	* The file where the managed script configuration is located.
	*/
	ConfigFile: "MANAGED_SCRIPT_CONFIG_FILE",
	/**
	* The invocation directory used to resolve configuration and spawn the script.
	*/
	Cwd: "MANAGED_SCRIPT_CWD",
	/**
	* The resolved log level.
	*/
	LogLevel: "MANAGED_SCRIPT_LOGLEVEL",
	/**
	* The name of the managed script.
	*/
	Name: "MANAGED_SCRIPT_NAME"
});
// src/ManagedScript/defaultContext.ts
function defaultContext(context) {
	const { cli = {}, color, cwd, dryRun, env = process.env, logLevel, stdio = "inherit" } = context ?? {};
	const envLogLevel = env[ManagedScriptEnv.LogLevel];
	return {
		cli,
		color: color ?? cli.color ?? "auto",
		cwd: cwd ?? cli.cwd ?? env[ManagedScriptEnv.Cwd] ?? process.cwd(),
		dryRun: dryRun ?? cli.dryRun ?? false,
		env,
		logLevel: logLevel ?? cli.logLevel ?? (isLogLevel(envLogLevel) ? envLogLevel : "info"),
		stdio
	};
}
const knownLogLevels = /* @__PURE__ */ new Set([
	"debug",
	"error",
	"info",
	"silent",
	"warn"
]);
function isLogLevel(value) {
	return knownLogLevels.has(value);
}
// src/zx/ZXOptions.ts
/**
* @namespace
*/
const ZXOptions = { create(options) {
	const { cwd: optionsCwd, env: optionsEnv, logLevel: optionsLogLevel, stdio: optionsStdio, ...optionsRest } = options;
	const context = defaultContext({
		env: optionsEnv == null ? process.env : {
			...process.env,
			...optionsEnv
		},
		...optionsCwd == null ? {} : { cwd: optionsCwd },
		...optionsLogLevel == null ? {} : { logLevel: optionsLogLevel },
		...optionsStdio == null ? {} : { stdio: optionsStdio }
	});
	const { stderr, stdout } = Stdio.resolve(context.stdio);
	return {
		cwd: context.cwd,
		env: context.env,
		log: (entry) => {
			const target = entry.kind === "cmd" || entry.kind === "stdout" ? stdout : stderr;
			const colorEnabled = context.color === "always" || context.color === "auto" && autoColor(context.env, target);
			const previousOutput = log.output;
			const previousLevel = chalk.level;
			log.output = colorEnabled ? target : { write: (chunk) => target.write(stripVTControlCharacters(chunk)) };
			if (colorEnabled && !chalk.level) chalk.level = 1;
			else if (!colorEnabled) chalk.level = 0;
			try {
				log(entry.kind === "cmd" && (context.logLevel === "info" || context.logLevel === "debug") ? {
					...entry,
					verbose: true
				} : entry);
			} finally {
				log.output = previousOutput;
				chalk.level = previousLevel;
			}
		},
		preferLocal: true,
		quiet: context.logLevel === "silent",
		stdio: "inherit",
		verbose: context.logLevel === "debug",
		...optionsRest
	};
} };
function autoColor(env, stream) {
	if (env["NO_COLOR"] != null && env["NO_COLOR"] !== "") return false;
	const force = env["FORCE_COLOR"];
	return force == null ? stream.isTTY === true : force !== "0" && force !== "false";
}
export { ManagedScriptEnv, Stdio, ZXOptions, defaultContext };

//# sourceMappingURL=ZXOptions-3777499d.js.map