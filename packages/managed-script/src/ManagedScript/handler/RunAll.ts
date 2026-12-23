import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { detect, resolveCommand } from 'package-manager-detector';
import { normalizeAgentVersion, resolveAgent } from 'package-manager-detector/detect';

import type { ManagedScriptCommand } from '../../type.js';

import { Executor } from '../../internal/Executor.js';
import { Logger } from '../../internal/Logger.js';
import { ScriptInvocation } from '../../internal/ScriptInvocation.js';
import { Stdio } from '../../internal/Stdio.js';
import { ManagedScriptEnv } from '../../ManagedScriptEnv.js';
import { listScripts } from '../listScripts.js';
import { RunScript } from './RunScript.js';

interface ScriptTask {
  readonly name: string;
  readonly source: 'managed-script' | 'package.json';
}

/**
 * Runs scripts matching `scriptPrefix` and `scriptSeparator` from managed-script configuration and
 * the current package.json. Explicit `<name>!` package scripts override configured scripts.
 *
 * @param command
 */
export async function RunAll(command: ManagedScriptCommand.RunAll): Promise<void> {
  const { parallel = true, scriptPrefix, scriptSeparator: separator } = command.parameters;
  const { color, cwd, dryRun, env, logLevel, stdio } = command.context;
  const prefix = `${scriptPrefix}${separator}`;
  const configuredNames = await listScripts({ cwd });
  const matchingConfiguredNames = configuredNames.filter((name) => name.startsWith(prefix));
  const configuredNameSet = new Set(matchingConfiguredNames);
  const packageScriptNames = await readPackageScriptNames(cwd);
  const logger = Logger.create({ color, level: logLevel, stdio });
  const activeScriptName = env[ManagedScriptEnv.Name];
  const skipActiveScript = activeScriptName != null &&
    activeScriptName.startsWith(prefix) &&
    (configuredNameSet.has(activeScriptName) ||
      packageScriptNames.includes(activeScriptName) ||
      packageScriptNames.includes(`${activeScriptName}!`));

  if (skipActiveScript && activeScriptName != null) {
    logger.warn(
      `Skipping active script "${activeScriptName}" to prevent recursion.`,
    );
  }

  const tasks: Array<ScriptTask> = matchingConfiguredNames
    .filter((name) => !skipActiveScript || name !== activeScriptName)
    .map((name) => ({
      name,
      source: 'managed-script',
    }));
  const taskNames = new Set(tasks.map(({ name }) => name));

  for (const name of packageScriptNames) {
    if (!name.startsWith(prefix)) continue;
    if (skipActiveScript && (name === activeScriptName || name === `${activeScriptName}!`)) continue;
    const overriddenName = name.endsWith('!') ? name.slice(0, -1) : undefined;
    if (overriddenName != null && configuredNameSet.has(overriddenName)) continue;
    if (taskNames.has(name)) continue;
    tasks.push({ name, source: 'package.json' });
    taskNames.add(name);
  }

  if (tasks.length === 0) return;

  const agent = tasks.some(({ source }) => source === 'package.json')
    ? agentFromUserAgent(env['npm_config_user_agent']) ?? (await detect({ cwd }))?.agent ?? 'npm'
    : undefined;
  const { stdout } = Stdio.resolve(stdio);
  const runTask = async ({ name, source }: ScriptTask): Promise<void> => {
    if (source === 'managed-script') {
      await RunScript({ _: 'RunScript', context: command.context, parameters: { scriptName: name } });
      return;
    }

    if (agent == null) throw new Error('Unable to detect the package manager');
    const resolved = resolveCommand(agent, 'run', [name]);
    if (resolved == null) throw new Error(`Could not resolve "run" command for package manager "${agent}"`);
    const invocation = { target: { args: resolved.args, runner: resolved.command } };
    stdout.write(`$ ${ScriptInvocation.format(invocation)}\n`);
    if (dryRun) return;
    const exitCode = await Executor.run({ ...invocation.target, cwd, env, stdio });
    if (exitCode !== 0) throw new Error(`Script "${name}" exited with code ${exitCode}.`);
  };

  if (parallel) {
    await Promise.all(tasks.map(runTask));
  } else {
    for (const task of tasks) await runTask(task);
  }
}

function agentFromUserAgent(userAgent: string | undefined) {
  const [name, version] = userAgent?.split(' ', 1)[0]?.split('/') ?? [];
  switch (name) {
    case 'aube':
    case 'bun':
    case 'deno':
    case 'npm':
    case 'nub':
    case 'pnpm':
    case 'upm':
    case 'yarn':
      return resolveAgent(name, normalizeAgentVersion(version))?.agent;
    default:
      return undefined;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

async function readPackageScriptNames(cwd: string): Promise<Array<string>> {
  const packagePath = path.join(cwd, 'package.json');
  let contents: string;
  try {
    contents = await readFile(packagePath, 'utf8');
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') return [];
    throw error;
  }

  const manifest: unknown = JSON.parse(contents);
  if (!isRecord(manifest)) {
    throw new TypeError(`Invalid package.json at ${packagePath}: expected an object`);
  }
  const scripts: unknown = manifest['scripts'];
  if (scripts == null) return [];
  if (!isRecord(scripts)) {
    throw new TypeError(`Invalid scripts in package.json at ${packagePath}: expected an object`);
  }

  return Object.entries(scripts).map(([name, script]) => {
    if (typeof script !== 'string') {
      throw new TypeError(`Invalid package.json script "${name}" at ${packagePath}: expected a string`);
    }
    return name;
  });
}
