import { $ } from "@w5s/managed-script/zx";
import { t as npmRunAll } from "../npmRunAll-CUmuNlma.js";
// src/script/clean.ts
async function main() {
	await npmRunAll($)("clean", "/");
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=clean.js.map