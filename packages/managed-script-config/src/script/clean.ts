import { $ } from '@w5s/managed-script/zx';

import { managedScriptRunAll } from '../internal/managedScriptRunAll.js';
import { npmRunAllSeparator } from '../internal/npmRunAll.js';

export async function main() {
  await managedScriptRunAll($)('clean', npmRunAllSeparator);
}

if (import.meta.main) await main();
