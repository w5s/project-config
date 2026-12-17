// src/internal/betterDefaultConfig.ts
/**
* Curated defaults from [@pnpm/plugin-better-defaults](https://github.com/pnpm/plugin-better-defaults).
*
* @see https://github.com/pnpm/plugin-better-defaults
*/
const betterDefaultConfig = Object.freeze({
	blockExoticSubdeps: true,
	enableGlobalVirtualStore: true,
	enablePrePostScripts: false,
	ignorePatchFailures: false,
	minimumReleaseAge: 1440,
	optimisticRepeatInstall: true,
	resolutionMode: "lowest-direct",
	trustPolicy: "no-downgrade",
	trustPolicyIgnoreAfter: 10080,
	verifyDepsBeforeRun: "install"
});
// src/PnpmPermissions.ts
function mergePermissionMap(base, extension) {
	const merged = {};
	for (const [selector, permission] of Object.entries(extension)) if (permission != null) merged[selector] = permission;
	for (const [selector, permission] of Object.entries(base)) {
		if (permission == null) continue;
		const extensionPermission = merged[selector];
		merged[selector] = extensionPermission == null ? permission : {
			...extensionPermission,
			...permission
		};
	}
	return merged;
}
/**
* @namespace
*/
const PnpmPermissions = Object.freeze({
	/**
	* Merge two `permissions` settings. Base package capabilities win; extension can add selectors and unset capabilities.
	* An extension written as `{ rules, unused }` keeps that shape.
	*
	* @param base
	* @param extension
	*/
	merge(base, extension) {
		if (base == null && extension == null) return;
		const rules = mergePermissionMap(permissionMapOf(base), permissionMapOf(extension));
		if (extension != null && isPermissionRules(extension)) return {
			...extension,
			rules
		};
		if (extension == null && base != null && isPermissionRules(base)) return {
			...base,
			rules
		};
		return rules;
	},
	/**
	* Convert a `permissions` setting to a flat selector map.
	*
	* @param permissions The permissions setting to convert to a flat selector map.
	* @returns A flat selector map representing the permissions.
	*/
	toPermissionMap(permissions) {
		return permissionMapOf(permissions);
	}
});
function isPackagePermission(value) {
	if (!isRecord(value)) return false;
	const keys = Object.keys(value);
	return keys.length > 0 && keys.every((key) => key === "build" || key === "skills");
}
function isPermissionRules(permissions) {
	const hasUnusedPolicy = "unused" in permissions && (permissions.unused === "ignore" || permissions.unused === "warn");
	const hasRules = "rules" in permissions && !isPackagePermission(permissions.rules);
	return hasUnusedPolicy || hasRules;
}
function isRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
function permissionMapOf(permissions) {
	if (permissions == null) return {};
	if (isPermissionRules(permissions)) return permissions.rules ?? {};
	return permissions;
}
// src/defaultConfig.ts
function allowBuildsFromPermissions(permissions) {
	const allowBuilds = {};
	for (const [selector, permission] of Object.entries(PnpmPermissions.toPermissionMap(permissions))) if (permission?.build != null) allowBuilds[selector] = permission.build;
	return allowBuilds;
}
function createDefaultConfig(input) {
	return Object.freeze({
		...input,
		allowBuilds: allowBuildsFromPermissions(input.permissions)
	});
}
const defaultConfig = createDefaultConfig({
	...betterDefaultConfig,
	enableGlobalVirtualStore: false,
	minimumReleaseAgeExclude: ["@w5s/*"],
	overrides: {},
	permissions: {
		"@parcel/watcher": { build: true },
		"@swc/core": { build: true },
		"@w5s/pnpm-plugin-config": { skills: true },
		"core-js": { build: true },
		"core-js-pure": { build: true },
		"electron": { build: true },
		"es5-ext": { build: true },
		"esbuild": { build: true },
		"lefthook": { build: true },
		"nx": { build: true },
		"protobufjs": { build: true },
		"re2": { build: true },
		"sharp": { build: true },
		"sqlite3": { build: true }
	},
	verifyDepsBeforeRun: "warn"
});
// src/PnpmUserConfig.ts
function arrayMerge(base, extension) {
	const baseArray = base == null ? [] : Array.isArray(base) ? base : [base];
	const extensionArray = extension == null ? [] : Array.isArray(extension) ? extension : [extension];
	return baseArray.length === 0 && extensionArray.length === 0 ? void 0 : [.../* @__PURE__ */ new Set([...baseArray, ...extensionArray])];
}
function objectMergeDefault(base, extension, property) {
	return {
		...base[property],
		...extension[property]
	};
}
function objectMergeForce(base, extension, property) {
	return {
		...extension[property],
		...base[property]
	};
}
/**
* @namespace
*/
const PnpmUserConfig = Object.freeze({ 
/**
* Merge two configs immutably. `extension` values win; `base` fills in
* undefined slots. `allowBuilds` and `permissions` are deep-merged with base
* entries winning. Default `allowBuilds` compatibility entries are generated
* from `permissions` when the defaults are constructed. `overrides` is
* deep-merged with extension entries winning. `minimumReleaseAgeExclude`,
* `hoistPattern`, and `publicHoistPattern` are merged as deduplicated unions of both arrays
* (base first, extension second — so pnpm `!`-negation entries in extension
* can exclude org defaults).
*
* @param base
* @param extension
*/
merge(base, extension) {
	return {
		...extension,
		allowBuilds: objectMergeForce(base, extension, "allowBuilds"),
		blockExoticSubdeps: extension.blockExoticSubdeps ?? base.blockExoticSubdeps,
		enableGlobalVirtualStore: extension.enableGlobalVirtualStore ?? base.enableGlobalVirtualStore,
		enablePrePostScripts: extension.enablePrePostScripts ?? base.enablePrePostScripts,
		hoistPattern: arrayMerge(base.hoistPattern, extension.hoistPattern),
		ignorePatchFailures: extension.ignorePatchFailures ?? base.ignorePatchFailures,
		minimumReleaseAge: extension.minimumReleaseAge ?? base.minimumReleaseAge,
		minimumReleaseAgeExclude: arrayMerge(base.minimumReleaseAgeExclude, extension.minimumReleaseAgeExclude),
		optimisticRepeatInstall: extension.optimisticRepeatInstall ?? base.optimisticRepeatInstall,
		overrides: objectMergeDefault(base, extension, "overrides"),
		permissions: PnpmPermissions.merge(base.permissions, extension.permissions),
		publicHoistPattern: arrayMerge(base.publicHoistPattern, extension.publicHoistPattern),
		resolutionMode: extension.resolutionMode ?? base.resolutionMode,
		trustPolicy: extension.trustPolicy ?? base.trustPolicy,
		trustPolicyIgnoreAfter: extension.trustPolicyIgnoreAfter ?? base.trustPolicyIgnoreAfter,
		verifyDepsBeforeRun: extension.verifyDepsBeforeRun ?? base.verifyDepsBeforeRun
	};
} });
// src/hooks.ts
const hooks = { updateConfig(config) {
	return PnpmUserConfig.merge(defaultConfig, config);
} };
// src/meta.ts
const meta = Object.freeze({
	buildNumber: 0,
	name: "@w5s/pnpm-plugin-config",
	version: "1.23.0"
});
export { PnpmPermissions, PnpmUserConfig, defaultConfig, hooks, meta };

//# sourceMappingURL=index.js.map