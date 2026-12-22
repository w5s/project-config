import { ManagedScript } from "@w5s/managed-script";
import { $ } from "@w5s/managed-script/zx";
import "../npmRunAll-58daae9e.js";
// src/script/clean.ts
async function main() {
	await ManagedScript.runAll($)("clean", "/");
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=clean.js.map