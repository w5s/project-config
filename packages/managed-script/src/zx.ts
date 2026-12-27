import type { ZXShell } from './zx/ZXShell.js';

import { zx } from './zx/zx.js';

export * from './zx/defaults.js';
export * from './zx/isCI.js';
export * from './zx/zx.js';
export type * from './zx/ZXOptions.js';
export type * from './zx/ZXShell.js';
export type { ProcessOutput as ZXProcessOutput } from 'zx';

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
export const $: ZXShell = zx();
