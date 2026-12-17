import { defineConfig } from "@w5s/managed-script";
import path from "node:path";
import "./npmRunAll-58daae9e.js";
// src/config.ts
const configDir = new URL(".", import.meta.url).pathname;
const scriptDir = (...parts) => path.join(configDir, "script", ...parts);
const config = defineConfig({ scripts: {
	[`prepare/gitmodules`]: {
		args: [scriptDir("prepare", "gitmodules.js")],
		runner: "node"
	},
	[`prepare/lefthook`]: {
		args: [scriptDir("prepare", "lefthook.js")],
		runner: "node"
	},
	[`prepare/skills`]: {
		args: [scriptDir("prepare", "skills.js")],
		runner: "node"
	},
	build: {
		args: [scriptDir("build.js")],
		runner: "node"
	},
	clean: {
		args: [scriptDir("clean.js")],
		runner: "node"
	},
	format: {
		args: [scriptDir("format.js")],
		runner: "node"
	},
	lint: {
		args: [scriptDir("lint.js")],
		runner: "node"
	},
	prepare: {
		args: [scriptDir("prepare.js")],
		runner: "node"
	},
	rescue: {
		args: [scriptDir("rescue.js")],
		runner: "node"
	},
	test: {
		args: [scriptDir("test.js")],
		runner: "node"
	},
	typecheck: {
		args: [scriptDir("typecheck.js")],
		runner: "node"
	}
} });
// src/meta.ts
const meta = Object.freeze({
	buildNumber: 0,
	name: "@w5s/managed-script-config",
	version: "1.0.0-alpha.10"
});
export { config as default, meta };

//# sourceMappingURL=index.js.map