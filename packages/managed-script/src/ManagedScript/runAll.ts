import type { StdioOptions } from 'node:child_process';

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { detect, getUserAgent, resolveCommand } from 'package-manager-detector';

import type { ZXShell } from '../zx/ZXShell.js';

import { Logger } from '../internal/Logger.js';
import { ManagedScriptEnv } from '../ManagedScriptEnv.js';
import { ZXOptions } from '../zx/ZXOptions.js';
import { defaultContext } from './defaultContext.js';
import { listScripts } from './listScripts.js';

export interface RunAllOptions {
  readonly parallel?: boolean;
  readonly stdio?: StdioOptions;
}

interface ScriptTask {
  readonly name: string;
  readonly source: 'managed-script' | 'package.json';
}

/**
 * Runs scripts matching `scriptPrefix` and `separator` from managed-script configuration and
 * the current package.json. Explicit `<name>!` package scripts override configured scripts.
 *
 * @param shell
 */
export function runAll(shell: ZXShell) {
  return async (
    scriptPrefix: string,
    separator: string,
    { parallel = true, stdio }: RunAllOptions = {},
  ): Promise<void> => {
    const cwd = process.cwd();
    const prefix = `${scriptPrefix}${separator}`;
    const configuredNames = await listScripts({ cwd });
    const matchingConfiguredNames = configuredNames.filter((name) => name.startsWith(prefix));
    const configuredNameSet = new Set(matchingConfiguredNames);
    const packageScriptNames = await readPackageScriptNames(cwd);
    const activeScriptName = process.env[ManagedScriptEnv.Name];
    const skipActiveScript = activeScriptName != null &&
      activeScriptName.startsWith(prefix) &&
      (configuredNameSet.has(activeScriptName) ||
        packageScriptNames.includes(activeScriptName) ||
        packageScriptNames.includes(`${activeScriptName}!`));

    if (skipActiveScript && activeScriptName != null) {
      const { color, logLevel, stdio: resolvedStdio } = defaultContext({ ...(stdio == null ? {} : { stdio }) });
      Logger.create({ color, level: logLevel, stdio: resolvedStdio }).warn(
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
      ? getUserAgent() ?? (await detect({ cwd }))?.agent ?? 'npm'
      : undefined;
    const log = stdio == null ? undefined : ZXOptions.create({ stdio }).log;
    const taskShell = stdio == null ? shell : shell({ stdio, ...(log == null ? {} : { log }) });
    const runTask = async ({ name, source }: ScriptTask): Promise<void> => {
      if (source === 'managed-script') {
        await taskShell`managed-script ${name}`;
        return;
      }

      if (agent == null) throw new Error('Unable to detect the package manager');
      const command = resolveCommand(agent, 'run', [name]);
      if (command == null) throw new Error(`Could not resolve "run" command for package manager "${agent}"`);
      await taskShell`${command.command} ${command.args}`;
    };

    if (parallel) {
      await Promise.all(tasks.map(runTask));
    } else {
      for (const task of tasks) await runTask(task);
    }
  };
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
