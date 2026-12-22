import type { ZXShell } from '@w5s/managed-script/zx';

import { ManagedScript, ManagedScriptEnv } from '@w5s/managed-script';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import npmRunAllTasks from 'npm-run-all2';

import { detectAgent } from './detectAgent.js';
import { npmCommandOrThrow } from './npmCommandOrThrow.js';

export interface ManagedScriptRunAllOptions {
  readonly parallel?: boolean;
}

interface ScriptTask {
  readonly name: string;
  readonly source: 'managed-script' | 'package.json';
}

const whitespacePattern = /\s/;
const globSpecialCharacterPattern = /[{}*?()[\]\\!+@]/g;

/**
 * Runs scripts matching `scriptPrefix` and `separator` from managed-script configuration and
 * the current package.json. Explicit `<name>!` package scripts override configured scripts.
 *
 * @param shell
 */
export function managedScriptRunAll(shell: ZXShell) {
  return async (
    scriptPrefix: string,
    separator: string,
    { parallel = true }: ManagedScriptRunAllOptions = {},
  ): Promise<void> => {
    const cwd = process.cwd();
    const prefix = `${scriptPrefix}${separator}`;
    const configuredNames = await ManagedScript.listScripts({ cwd });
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
      logSkippedActiveScript(activeScriptName);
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

    const agent = tasks.some(({ source }) => source === 'package.json') ? await detectAgent() : undefined;
    const npmPath = agent == null ? undefined : npmCommandOrThrow(agent, 'agent', []).command;
    const runTask = async ({ name, source }: ScriptTask): Promise<void> => {
      if (source === 'managed-script') {
        await shell`managed-script ${name}`;
        return;
      }

      if (whitespacePattern.test(name)) {
        throw new Error('npm-run-all2 does not support whitespace in script names');
      }
      await npmRunAllTasks(name.replaceAll(globSpecialCharacterPattern, (character) =>
        character === '{' || character === '}' ? `[${character}]` : `\\${character}`), {
        npmPath: npmPath ?? null,
        parallel,
        printLabel: true,
        stderr: process.stderr,
        stdin: process.stdin,
        stdout: process.stdout,
      });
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

function logSkippedActiveScript(name: string): void {
  const logLevel = process.env[ManagedScriptEnv.LogLevel];
  if (logLevel === 'silent' || logLevel === 'error') return;
  process.stderr.write(`managed-script: warning: Skipping active script "${name}" to prevent recursion.\n`);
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
