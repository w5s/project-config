import { ManagedScript } from '@w5s/managed-script';

import { npmRunAllSeparator } from '../internal/npmRunAll.js';

export async function main() {
  await ManagedScript.runAll({ scriptPrefix: 'typecheck', scriptSeparator: npmRunAllSeparator });
}

if (import.meta.main) await main();
