import { $ } from "@w5s/managed-script/zx";
import { t as npmRunAll } from "../npmRunAll-CUmuNlma.js";
// src/script/typecheck.ts
async function main() {
	await npmRunAll($)("typecheck", "/");
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=typecheck.js.map