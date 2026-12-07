import { $ } from "@w5s/managed-script/zx";
import { t as npmRunAll } from "../npmRunAll-CUmuNlma.js";
// src/script/test.ts
async function main() {
	await npmRunAll($)("test", "/");
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=test.js.map