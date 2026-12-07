import { $ } from '@w5s/managed-script/zx';

import { npmRunAll, npmRunAllSeparator } from '../internal/npmRunAll.js';

export async function main() {
  await npmRunAll($)('typecheck', npmRunAllSeparator);
}

if (import.meta.main) await main();
