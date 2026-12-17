import { $ } from "@w5s/managed-script/zx";
import { t as npmRunAll } from "../npmRunAll-58daae9e.js";
// src/script/prepare.ts
async function main() {
	await npmRunAll($)("prepare", "/");
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=prepare.js.map