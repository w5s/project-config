import { ManagedScriptEnv, Stdio, defaultContext } from "./Stdio-492db8d2.js";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { detect, resolveCommand } from "package-manager-detector";
import { normalizeAgentVersion, resolveAgent } from "package-manager-detector/detect";
import { spawn } from "node:child_process";
import { loadConfig } from "c12";
import path$1 from "node:path/win32";
// src/internal/Executor.ts
/**
* Runs a shell command (`run`), or a program spawned directly without a shell (`runner`).
* Stdio is inherited by default and the exit code is forwarded.
*/
const Executor = { async run(request) {
	const env = request.env == null ? process.env : {
		...process.env,
		...request.env
	};
	const options = {
		cwd: request.cwd,
		env,
		stdio: request.stdio ?? "inherit"
	};
	const child = request.runner == null ? spawn(request.run, {
		...options,
		shell: true
	}) : spawn(request.runner, request.args ?? [], {
		...options,
		shell: false
	});
	child.stdin?.end();
	child.stdout?.resume();
	child.stderr?.resume();
	return new Promise((resolve, reject) => {
		child.on("error", reject);
		child.on("close", (code, signal) => {
			resolve(code ?? (signal == null ? 1 : 128));
		});
	});
} };
// src/meta.ts
const meta = Object.freeze({
	binaryLabel: "W5S Managed Script",
	binaryName: "managed-script",
	binaryVersion: "1.0.0-alpha.9",
	buildNumber: 1,
	name: "@w5s/managed-script",
	version: "1.0.0-alpha.9"
});
// src/internal/Logger.ts
/**
* Rank order used to compare log levels, higher means more verbose.
*/
const logLevelRank = {
	debug: 4,
	error: 1,
	info: 3,
	silent: 0,
	warn: 2
};
/**
* Creates a logger writing to `stream`, filtering out messages above the configured `level`.
*/
const Logger = { create({ color = "auto", level, name = meta.binaryName, stdio }) {
	const { stderr } = Stdio.resolve(stdio);
	const write = (messageLevel, message) => {
		if (!(logLevelRank[messageLevel] <= logLevelRank[level])) return;
		const outputStream = stderr;
		const shouldColor = color === "always" || color === "auto" && "isTTY" in outputStream && outputStream.isTTY === true;
		const colorCode = {
			debug: "\x1B[36m",
			error: "\x1B[31m",
			info: "",
			silent: "",
			warn: "\x1B[33m"
		}[messageLevel];
		const label = {
			debug: "debug",
			error: "error",
			info: "",
			silent: "",
			warn: "warning"
		}[messageLevel];
		const coloredLabel = shouldColor && colorCode !== "" ? `${colorCode}${label}\u{1B}[0m` : label;
		const prefix = label === "" ? `${name}: ` : `${name}: ${coloredLabel}: `;
		outputStream.write(`${prefix}${message}\n`);
	};
	return {
		debug: (message) => write("debug", message),
		error: (message) => write("error", message),
		info: (message) => write("info", message),
		warn: (message) => write("warn", message)
	};
} };
// src/internal/ScriptInvocation.ts
const shellSafe = /^[\w@%+=:,./-]+$/;
/**
* @namespace
*/
const ScriptInvocation = {
	/**
	* Builds the command line shown to the user and the target passed to the executor.
	* A `run` script stays one command string. A `runner` script receives real arguments.
	*
	* @param script
	* @param scriptArgs
	*/
	create(script, scriptArgs) {
		if (script.runner != null) return { target: {
			args: [...script.args, ...scriptArgs],
			runner: script.runner
		} };
		return { target: { run: [script.run, ...scriptArgs.map((argument) => quoteShell(argument))].join(" ") } };
	},
	/**
	* Returns the command line as a string suitable for display.
	*
	* @param self
	*/
	format(self) {
		const { args, run, runner } = self.target;
		return runner == null ? run : formatArgv([runner, ...args ?? []]);
	}
};
function formatArgv(argv) {
	return argv.map((part) => shellSafe.test(part) ? part : quoteShell(part)).join(" ");
}
function quoteShell(value) {
	return `'${value.replaceAll("'", String.raw`'\''`)}'`;
}
// src/internal/ConfigLoader.ts
const ConfigLoader = { 
/**
* Load the configuration of the nearest directory, from `cwd` upward, that defines a non-empty one.
*
* @param options
* @param options.cwd
*/
async load({ cwd }) {
	for (const dir of ancestors(cwd)) {
		const result = await loadFrom(dir);
		if (Object.keys(result.config).length > 0) return toLoaderResult(dir, result);
	}
	return {
		config: {},
		configFile: void 0,
		layers: []
	};
} };
function* ancestors(start) {
	for (let dir = path.resolve(start), parent = path.dirname(dir);; dir = parent, parent = path.dirname(dir)) {
		yield dir;
		if (parent === dir) return;
	}
}
async function hasPackageJson(dir) {
	try {
		await access(path.join(dir, "package.json"));
		return true;
	} catch (error) {
		if (error instanceof Error && "code" in error && (error.code === "ENOENT" || error.code === "ENOTDIR")) return false;
		throw error;
	}
}
async function loadFrom(dir) {
	return loadConfig({
		cwd: dir,
		name: meta.binaryName,
		packageJson: await hasPackageJson(dir) ? [meta.binaryName] : false
	});
}
function toLoaderResult(dir, result) {
	const resolveFile = (configFile) => path.resolve(dir, configFile === `${meta.binaryName}.config` ? result.configFile ?? configFile : configFile);
	const layers = (result.layers ?? []).filter((layer) => layer.config != null && Object.keys(layer.config).length > 0).map((layer) => layer.configFile === void 0 ? layer : {
		...layer,
		configFile: resolveFile(layer.configFile)
	});
	return {
		config: result.config,
		configFile: layers.find((layer) => layer.configFile !== void 0)?.configFile,
		layers
	};
}
// src/ManagedScript/resolveScripts.ts
function resolveScripts(loaded) {
	const scripts = {};
	const layers = loaded.layers.length > 0 ? loaded.layers : [{ config: loaded.config }];
	for (const layer of layers) for (const [name, command] of Object.entries(layer.config?.scripts ?? {})) {
		const configFile = layer.configFile ?? loaded.configFile;
		const configDir = configFile == null ? void 0 : path$1.dirname(configFile);
		scripts[name] ??= {
			...normalizeScript(name, command),
			configDir,
			configFile
		};
	}
	return { scripts };
}
function isPlainObject(value) {
	return Object.prototype.toString.call(value) === "[object Object]";
}
function isStringArray(value) {
	return Array.isArray(value) && value.every((item) => typeof item === "string");
}
const allowedKeys = /* @__PURE__ */ new Set([
	"args",
	"run",
	"runner"
]);
function normalizeScript(name, definition) {
	if (typeof definition === "string") return requireRun(name, definition);
	if (!isPlainObject(definition)) throw new TypeError(`Script "${name}" must be a shell command string or an object with "run", or "runner" and "args".`);
	const unknownKeys = Object.keys(definition).filter((key) => !allowedKeys.has(key));
	if (unknownKeys.length > 0) throw new TypeError(`Script "${name}" has unknown option(s): ${unknownKeys.join(", ")}.`);
	const { args, run, runner } = definition;
	if (run !== void 0) {
		if (runner !== void 0 || args !== void 0) throw new TypeError(`Script "${name}" cannot mix "run" with "runner" or "args".`);
		return requireRun(name, run);
	}
	if (typeof runner !== "string" || runner.trim().length === 0) throw new TypeError(`Script "${name}" runner must be a non-empty string.`);
	if (args !== void 0 && !isStringArray(args)) throw new TypeError(`Script "${name}" args must be an array of strings.`);
	return {
		args: [...args ?? []],
		runner
	};
}
function requireRun(name, run) {
	if (typeof run !== "string" || run.trim().length === 0) throw new TypeError(`Script "${name}" run must be a non-empty string.`);
	return { run };
}
// src/ManagedScript/listScripts.ts
/**
* Lists the script names available from the managed-script configuration for a working directory.
*
* @param options
* @param options.cwd
*/
async function listScripts(options) {
	const loaded = await ConfigLoader.load({ cwd: options.cwd });
	return Object.keys(resolveScripts(loaded).scripts);
}
// src/internal/PackageScriptOverride.ts
/**
* Suffix marking a package.json script as an override of the managed script with the same name.
*/
const OVERRIDE_MARKER = "!";
/**
* @namespace
*/
const PackageScriptOverride = {
	/**
	* Returns the name of the override script (`<name>!`) if it is defined in `<cwd>/package.json`.
	*
	* @param options
	* @param options.cwd
	* @param options.name
	*/
	async find({ cwd, name }) {
		const overrideName = `${name}${OVERRIDE_MARKER}`;
		try {
			const scripts = JSON.parse(await readFile(path.join(cwd, "package.json"), "utf8"))?.scripts;
			return scripts != null && typeof scripts === "object" && Object.hasOwn(scripts, overrideName) && typeof scripts[overrideName] === "string" ? overrideName : void 0;
		} catch {
			return;
		}
	},
	/**
	* The marker used to identify override scripts in `package.json`.
	*/
	marker: OVERRIDE_MARKER
};
// src/internal/ScriptNameResolver.ts
/**
* Resolves the script name to run.
*
* Priority: first positional CLI argument > `npm_lifecycle_event` env var.
*
* `MANAGED_SCRIPT_NAME` is deliberately not read: it is only provided to the spawned script, so that
* an inherited value can never shadow the name of a nested invocation.
*/
const ScriptNameResolver = { resolve({ env, scriptName }) {
	return scriptName ?? env["npm_lifecycle_event"];
} };
// src/ManagedScript/handler/RunScript.ts
async function RunScript(command) {
	const { context: { color, cwd, dryRun, env, logLevel, stdio }, parameters: { scriptArgs = [], scriptName } } = command;
	const { stdout } = Stdio.resolve(stdio);
	const logger = Logger.create({
		color,
		level: logLevel,
		stdio
	});
	const loaded = await ConfigLoader.load({ cwd });
	logger.debug(`Resolved configuration from ${loaded.configFile ?? "defaults (no config file found)"}`);
	const { scripts } = resolveScripts(loaded);
	const name = ScriptNameResolver.resolve({
		env,
		scriptName
	});
	if (name == null) throw new Error("Unable to resolve the script name. Pass it as the first argument or run through an npm/pnpm script (npm_lifecycle_event).");
	const overrideName = await PackageScriptOverride.find({
		cwd,
		name
	});
	let invocation;
	let scriptLabel;
	let origin;
	if (overrideName == null) {
		const script = scripts[name];
		if (script == null) {
			const available = Object.keys(scripts);
			throw new Error(`No script named "${name}" found in the configuration.${available.length > 0 ? ` Available scripts: ${available.join(", ")}.` : " No scripts are configured."}`);
		}
		invocation = ScriptInvocation.create(script, scriptArgs);
		scriptLabel = name;
		origin = script;
		logger.debug(`Script found in configuration: ${path.relative(cwd, script.configFile)}`);
	} else {
		origin = {
			args: [
				"run",
				overrideName,
				...scriptArgs.length > 0 ? ["--"] : []
			],
			configDir: void 0,
			configFile: void 0,
			runner: "npm"
		};
		invocation = ScriptInvocation.create(origin, scriptArgs);
		scriptLabel = overrideName;
		logger.debug(`Script "${name}" overridden by package.json script "${overrideName}"`);
	}
	stdout.write(`$ ${ScriptInvocation.format(invocation)}\n`);
	if (dryRun) return 0;
	const scriptEnv = {
		...env,
		[ManagedScriptEnv.Color]: color,
		[ManagedScriptEnv.ConfigDir]: origin.configDir,
		[ManagedScriptEnv.ConfigFile]: origin.configFile,
		[ManagedScriptEnv.Cwd]: cwd,
		[ManagedScriptEnv.LogLevel]: logLevel,
		[ManagedScriptEnv.Name]: name
	};
	const exitCode = await Executor.run({
		...invocation.target,
		cwd,
		env: scriptEnv,
		stdio
	});
	if (exitCode !== 0) throw new Error(`Script "${scriptLabel}" exited with code ${exitCode}.`);
	return exitCode;
}
// src/ManagedScript/handler/RunAll.ts
/**
* Runs scripts matching `scriptPrefix` and `scriptSeparator` from managed-script configuration and
* the current package.json. Explicit `<name>!` package scripts override configured scripts.
*
* @param command
*/
async function RunAll(command) {
	const { parallel = true, scriptPrefix, scriptSeparator: separator } = command.parameters;
	const { color, cwd, dryRun, env, logLevel, stdio } = command.context;
	const prefix = `${scriptPrefix}${separator}`;
	const matchingConfiguredNames = (await listScripts({ cwd })).filter((name) => name.startsWith(prefix));
	const configuredNameSet = new Set(matchingConfiguredNames);
	const packageScriptNames = await readPackageScriptNames(cwd);
	const logger = Logger.create({
		color,
		level: logLevel,
		stdio
	});
	const activeScriptName = env[ManagedScriptEnv.Name];
	const skipActiveScript = activeScriptName != null && activeScriptName.startsWith(prefix) && (configuredNameSet.has(activeScriptName) || packageScriptNames.includes(activeScriptName) || packageScriptNames.includes(`${activeScriptName}!`));
	if (skipActiveScript && activeScriptName != null) logger.warn(`Skipping active script "${activeScriptName}" to prevent recursion.`);
	const tasks = matchingConfiguredNames.filter((name) => !skipActiveScript || name !== activeScriptName).map((name) => ({
		name,
		source: "managed-script"
	}));
	const taskNames = new Set(tasks.map(({ name }) => name));
	for (const name of packageScriptNames) {
		if (!name.startsWith(prefix)) continue;
		if (skipActiveScript && (name === activeScriptName || name === `${activeScriptName}!`)) continue;
		const overriddenName = name.endsWith("!") ? name.slice(0, -1) : void 0;
		if (overriddenName != null && configuredNameSet.has(overriddenName)) continue;
		if (taskNames.has(name)) continue;
		tasks.push({
			name,
			source: "package.json"
		});
		taskNames.add(name);
	}
	if (tasks.length === 0) return;
	const agent = tasks.some(({ source }) => source === "package.json") ? agentFromUserAgent(env["npm_config_user_agent"]) ?? (await detect({ cwd }))?.agent ?? "npm" : void 0;
	const { stdout } = Stdio.resolve(stdio);
	const runTask = async ({ name, source }) => {
		if (source === "managed-script") {
			await RunScript({
				_: "RunScript",
				context: command.context,
				parameters: { scriptName: name }
			});
			return;
		}
		if (agent == null) throw new Error("Unable to detect the package manager");
		const resolved = resolveCommand(agent, "run", [name]);
		if (resolved == null) throw new Error(`Could not resolve "run" command for package manager "${agent}"`);
		const invocation = { target: {
			args: resolved.args,
			runner: resolved.command
		} };
		stdout.write(`$ ${ScriptInvocation.format(invocation)}\n`);
		if (dryRun) return;
		const exitCode = await Executor.run({
			...invocation.target,
			cwd,
			env,
			stdio
		});
		if (exitCode !== 0) throw new Error(`Script "${name}" exited with code ${exitCode}.`);
	};
	if (parallel) await Promise.all(tasks.map(runTask));
	else for (const task of tasks) await runTask(task);
}
function agentFromUserAgent(userAgent) {
	const [name, version] = userAgent?.split(" ", 1)[0]?.split("/") ?? [];
	switch (name) {
		case "aube":
		case "bun":
		case "deno":
		case "npm":
		case "nub":
		case "pnpm":
		case "upm":
		case "yarn": return resolveAgent(name, normalizeAgentVersion(version))?.agent;
		default: return;
	}
}
function isRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
async function readPackageScriptNames(cwd) {
	const packagePath = path.join(cwd, "package.json");
	let contents;
	try {
		contents = await readFile(packagePath, "utf8");
	} catch (error) {
		if (error instanceof Error && "code" in error && error.code === "ENOENT") return [];
		throw error;
	}
	const manifest = JSON.parse(contents);
	if (!isRecord(manifest)) throw new TypeError(`Invalid package.json at ${packagePath}: expected an object`);
	const scripts = manifest["scripts"];
	if (scripts == null) return [];
	if (!isRecord(scripts)) throw new TypeError(`Invalid scripts in package.json at ${packagePath}: expected an object`);
	return Object.entries(scripts).map(([name, script]) => {
		if (typeof script !== "string") throw new TypeError(`Invalid package.json script "${name}" at ${packagePath}: expected a string`);
		return name;
	});
}
// src/ManagedScript/execute.ts
const handlers = {
	RunAll,
	RunScript
};
/**
* Dispatch the command to the appropriate handler based on its type.
*
* @param command
*/
async function execute(command) {
	const context = defaultContext(command.context);
	return handlers[command._]({
		...command,
		context
	});
}
// src/ManagedScript/runAll.ts
/**
* Runs scripts matching the prefix and separator from configuration and package.json.
*
* @param parameters
* @param context
*/
async function runAll(parameters, context) {
	return execute({
		_: "RunAll",
		context: context ?? {},
		parameters
	});
}
// src/ManagedScript/runScript.ts
async function runScript(parameters, context) {
	return execute({
		_: "RunScript",
		context: context ?? {},
		parameters
	});
}
// src/ManagedScript.ts
/**
* @namespace
*/
const ManagedScript = Object.freeze({
	runAll,
	runScript
});
export { ManagedScript, meta };

//# sourceMappingURL=ManagedScript-dd9a7527.js.map