import { $ as $$1 } from "zx";
import { ZXOptions } from "./ZXOptions-3777499d.js";
import { bool, cleanEnv } from "envalid";
// src/zx/zx.ts
/**
* Creates a zx `$` preset configured from managed-script context and environment variables.
*
* @param options
*/
function zx(options = {}) {
	const env = options.env == null ? process.env : {
		...process.env,
		...options.env
	};
	return $$1(ZXOptions.create({
		env,
		...options.cwd == null ? {} : { cwd: options.cwd },
		...options.logLevel == null ? {} : { logLevel: options.logLevel },
		...options.stdio == null ? {} : { stdio: options.stdio }
	}));
}
// src/zx/defaults.ts
/**
* Default ZX options for the managed script environment.
*/
const defaults = ZXOptions.create({});
// src/internal/lazy.ts
function lazy(fn) {
	let cached;
	return () => {
		cached ??= fn();
		return cached;
	};
}
// src/zx/isCI.ts
const envSchema = {
	CI: bool({ default: false }),
	CONTINUOUS_INTEGRATION: bool({ default: false })
};
const getEnvClean = lazy(() => cleanEnv(process.env, envSchema, { reporter: null }));
/**
* Determines if the current environment is a CI (Continuous Integration) environment.
* Checks the `CI` and `CONTINUOUS_INTEGRATION` environment variables to determine if the current environment is a CI environment.
*
* @example
* ```ts
* const ci = isCI();
* ```
* @returns `true` if the current environment is a CI environment, otherwise `false`
*/
const isCI = lazy(() => getEnvClean().CI || getEnvClean().CONTINUOUS_INTEGRATION);
// src/zx.ts
/**
* Default `$` preset for scripts launched by managed-script.
* Reads `MANAGED_SCRIPT_*` from the process environment at import time.
*
* @example
* ```ts
* import { $ } from '@w5s/managed-script/zx';
* await $`echo Hello, world!`;
* ```
*/
const $ = zx();
export { $, defaults, isCI, zx };

//# sourceMappingURL=zx.js.map