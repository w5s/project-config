import { ManagedScript } from "@w5s/managed-script";
import "../npmRunAll-58daae9e.js";
// src/script/format.ts
async function main() {
	await ManagedScript.runAll({
		scriptPrefix: "format",
		scriptSeparator: "/"
	});
}
if (import.meta.main) await main();
export { main };

//# sourceMappingURL=format.js.map