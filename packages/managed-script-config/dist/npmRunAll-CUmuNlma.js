import npmRunAllTasks from "npm-run-all2";
import { n as detectAgent, t as npmCommandOrThrow } from "./npmCommandOrThrow-D7r_D9iV.js";
// src/internal/npmRunAll.ts
const whitespacePattern = /\s/;
/**
* Runs every script whose name starts with `scriptPrefix` and `separator`.
*
* `pnpm` natively supports running multiple scripts matching a regex
* (`pnpm run "/^prefix\/.*$/"`), which is used directly. Every other package manager (npm,
* yarn, bun, ...) has no equivalent built-in feature, so the `npm-run-all2` Node API is used
* instead to discover and run the matched scripts, via the detected package manager.
*
* @param shell zx shell used to run the resolved `pnpm` command. Unused for other package
* managers, which run through the `npm-run-all2` Node API instead.
* @returns a function that takes the script prefix and separator.
* @example
* ```ts
* import { $ } from '@w5s/managed-script/zx';
* import { npmRunAll, npmRunAllSeparator } from '../internal/npmRunAll.js';
* await npmRunAll($)('prepare', npmRunAllSeparator);
* ```
*/
function npmRunAll(shell) {
	return async (scriptPrefix, separator) => {
		const agent = await detectAgent();
		const prefix = `${scriptPrefix}${separator}`;
		switch (agent) {
			case "pnpm":
				await shell`pnpm run ${`/^${prefix.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}.*/`}`;
				return;
			default:
				const { command: npmPath } = npmCommandOrThrow(agent, "agent", []);
				if (whitespacePattern.test(prefix)) throw new Error("npm-run-all2 does not support whitespace in script prefixes or separators");
				const escapedPrefix = prefix.replaceAll(/[{}*?()[\]\\!+@]/g, (character) => character === "{" || character === "}" ? `[${character}]` : `\\${character}`);
				await npmRunAllTasks(`${escapedPrefix}*`, {
					npmPath,
					parallel: true,
					printLabel: true,
					stderr: process.stderr,
					stdin: process.stdin,
					stdout: process.stdout
				});
		}
	};
}
export { npmRunAll as t };

//# sourceMappingURL=npmRunAll-CUmuNlma.js.map