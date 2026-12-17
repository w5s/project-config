import { $ } from "@w5s/managed-script/zx";
import { t as npmRunAll } from "../npmRunAll-58daae9e.js";
// src/script/test.ts
async function main() {
	await npmRunAll($)("test", "/");
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=test.js.map