import { ManagedScript } from '@w5s/managed-script';
import { $ } from '@w5s/managed-script/zx';

import { npmRunAllSeparator } from '../internal/npmRunAll.js';

export async function main() {
  await ManagedScript.runAll($)('typecheck', npmRunAllSeparator);
}

if (import.meta.main) await main();
