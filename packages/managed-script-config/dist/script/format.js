import { $ } from "@w5s/managed-script/zx";
import { t as npmRunAll } from "../npmRunAll-CUmuNlma.js";
// src/script/format.ts
async function main() {
	await npmRunAll($)("format", "/");
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=format.js.map