import { $ } from "@w5s/managed-script/zx";
import { t as npmRunAll } from "../npmRunAll-58daae9e.js";
// src/script/format.ts
async function main() {
	await npmRunAll($)("format", "/");
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=format.js.map