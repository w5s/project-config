import { $, isCI } from "@w5s/managed-script/zx";
import { t as isGit } from "../../isGit-2fe37979.js";
import { t as npmExec } from "../../npmExec-ab94c9a3.js";
// src/script/prepare/lefthook.ts
async function main() {
	if (!isCI() && isGit) await npmExec($)("lefthook", ["install"]);
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=lefthook.js.map