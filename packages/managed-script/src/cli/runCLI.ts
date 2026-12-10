import { Builtins, Cli } from 'clipanion';
import { readFile } from 'node:fs/promises';

import { meta } from '../meta.js';
import { RootCommand } from './RootCommand.js';

const lifecycleCommand = /^managed-script(?:\s|$)/;
const activeLifecycleEnv = 'MANAGED_SCRIPT_ACTIVE_LIFECYCLE';

export async function runCLI(): Promise<void> {
  const cli = new Cli({
    binaryLabel: meta.binaryLabel,
    binaryName: meta.binaryName,
    binaryVersion: meta.binaryVersion,
  });

  cli.register(RootCommand);
  cli.register(Builtins.HelpCommand);
  cli.register(Builtins.VersionCommand);

  try {
    const args = process.argv.slice(2);
    const lifecycleName = process.env['npm_lifecycle_event'];
    const isShorthand = lifecycleName != null && lifecycleName !== '' && await isPackageScriptShorthand(lifecycleName);
    if (isShorthand) {
      process.env[activeLifecycleEnv] = JSON.stringify([process.env['npm_package_json'], lifecycleName]);
    }
    await cli.runExit(isShorthand ? ['--', lifecycleName, ...args] : args, {
      stderr: process.stderr,
      stdin: process.stdin,
      stdout: process.stdout,
    });
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }

  async function isPackageScriptShorthand(lifecycleName: string): Promise<boolean> {
    const lifecycleScript = process.env['npm_lifecycle_script']?.trim();
    const packageJson = process.env['npm_package_json'];
    if (packageJson == null || lifecycleScript == null || !lifecycleCommand.test(lifecycleScript)) {
      return false;
    }
    // Child processes inherit lifecycle metadata, including direct pnpm exec invocations.
    if (process.env[activeLifecycleEnv] === JSON.stringify([packageJson, lifecycleName])) return false;

    const manifest: unknown = JSON.parse(await readFile(packageJson, 'utf8'));
    if (manifest == null || typeof manifest !== 'object' || !('scripts' in manifest)) return false;
    const scripts = manifest.scripts;
    if (scripts == null || typeof scripts !== 'object' || !Object.hasOwn(scripts, lifecycleName)) return false;
    const script: unknown = Reflect.get(scripts, lifecycleName);
    return typeof script === 'string' && script.trim() === meta.binaryName;
  }
}
