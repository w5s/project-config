import { ConfigLoader } from '../internal/ConfigLoader.js';
import { resolveScripts } from './resolveScripts.js';

export interface ListScriptsOptions {
  readonly cwd: string;
}

/**
 * Lists the script names available from the managed-script configuration for a working directory.
 *
 * @param options
 * @param options.cwd
 */
export async function listScripts(options: ListScriptsOptions): Promise<Array<string>> {
  const loaded = await ConfigLoader.load({ cwd: options.cwd });
  return Object.keys(resolveScripts(loaded).scripts);
}
