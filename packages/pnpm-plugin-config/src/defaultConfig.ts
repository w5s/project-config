import type { PnpmUserConfig } from './PnpmUserConfig.js';

import { betterDefaultConfig } from './internal/betterDefaultConfig.js';
import { PnpmPermissions } from './PnpmPermissions.js';

function allowBuildsFromPermissions(
  permissions: PnpmPermissions | undefined,
): Record<string, boolean> {
  const allowBuilds: Record<string, boolean> = {};
  for (const [selector, permission] of Object.entries(PnpmPermissions.toPermissionMap(permissions))) {
    if (permission?.build != null) {
      allowBuilds[selector] = permission.build;
    }
  }
  return allowBuilds;
}

function createDefaultConfig<const T extends object & { permissions?: PnpmPermissions }>(
  input: T,
): Readonly<T & { allowBuilds: Record<string, boolean> }> {
  return Object.freeze({
    ...input,
    allowBuilds: allowBuildsFromPermissions(input.permissions),
  });
}

// Opinionated defaults inspired by @pnpm/plugin-better-defaults, extended with org-specific settings.
export const defaultConfig = createDefaultConfig({
  ...betterDefaultConfig,
  enableGlobalVirtualStore: false, // FIXME: this does not work
  minimumReleaseAgeExclude: ['@w5s/*'],
  overrides: {},
  permissions: {
    '@parcel/watcher': { build: true },
    '@swc/core': { build: true },
    '@w5s/pnpm-plugin-config': { skills: true },
    'core-js': { build: true },
    'core-js-pure': { build: true },
    'electron': { build: true },
    'es5-ext': { build: true },
    'esbuild': { build: true },
    'lefthook': { build: true },
    'nx': { build: true },
    'protobufjs': { build: true },
    're2': { build: true },
    'sharp': { build: true },
    'sqlite3': { build: true },
  },
  verifyDepsBeforeRun: 'warn', // FIXME: Causes infinite loop with prepare and pnpm run inside prepare/postinstall
}) satisfies PnpmUserConfig;
