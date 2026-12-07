import { $ } from "@w5s/managed-script/zx";
import { t as npmRunAll } from "../npmRunAll-CUmuNlma.js";
// src/script/build.ts
async function main() {
	await npmRunAll($)("build", "/");
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=build.js.map