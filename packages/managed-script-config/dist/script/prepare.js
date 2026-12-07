import { $ } from "@w5s/managed-script/zx";
import { t as npmRunAll } from "../npmRunAll-CUmuNlma.js";
// src/script/prepare.ts
async function main() {
	await npmRunAll($)("prepare", "/");
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=prepare.js.map