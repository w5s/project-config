import { $ } from "@w5s/managed-script/zx";
import { managedScriptRunAll } from "../managedScriptRunAll-835cf5b4.js";
import "../npmRunAll-58daae9e.js";
// src/script/prepare.ts
async function main() {
	await managedScriptRunAll($)("prepare", "/");
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=prepare.js.map