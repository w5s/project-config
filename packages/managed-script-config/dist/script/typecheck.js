import { ManagedScript } from "@w5s/managed-script";
import "../npmRunAll-58daae9e.js";
// src/script/typecheck.ts
async function main() {
	await ManagedScript.runAll({
		scriptPrefix: "typecheck",
		scriptSeparator: "/"
	});
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=typecheck.js.map