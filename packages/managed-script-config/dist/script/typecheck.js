import { ManagedScript } from "@w5s/managed-script";
import { $ } from "@w5s/managed-script/zx";
import "../npmRunAll-58daae9e.js";
// src/script/typecheck.ts
async function main() {
	await ManagedScript.runAll($)("typecheck", "/");
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=typecheck.js.map