import { $ } from "@w5s/managed-script/zx";
import { managedScriptRunAll } from "../managedScriptRunAll-835cf5b4.js";
import "../npmRunAll-58daae9e.js";
// src/script/build.ts
async function main() {
	await managedScriptRunAll($)("build", "/");
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=build.js.map