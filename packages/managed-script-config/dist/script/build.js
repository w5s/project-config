import { $ } from "@w5s/managed-script/zx";
import { t as npmRunAll } from "../npmRunAll-58daae9e.js";
// src/script/build.ts
async function main() {
	await npmRunAll($)("build", "/");
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=build.js.map