import { $ } from "@w5s/managed-script/zx";
import { t as npmRunAll } from "../npmRunAll-58daae9e.js";
// src/script/clean.ts
async function main() {
	await npmRunAll($)("clean", "/");
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=clean.js.map