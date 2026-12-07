import { $ } from "@w5s/managed-script/zx";
import { t as npmRunAll } from "../npmRunAll-CUmuNlma.js";
// src/script/lint.ts
async function main() {
	await npmRunAll($)("lint", "/");
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=lint.js.map