import { ManagedScript } from "@w5s/managed-script";
import { $ } from "@w5s/managed-script/zx";
import "../npmRunAll-58daae9e.js";
// src/script/format.ts
async function main() {
	await ManagedScript.runAll($)("format", "/");
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=format.js.map