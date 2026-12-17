import { ESLintConfig, Project, interopDefault } from "@w5s/dev";
import prettierConfig from "@w5s/prettier-config";
import eslintConfig from "@eslint/js";
import globals from "globals";
import { eslintIgnores } from "@w5s/eslint-config-ignore";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import { mergeProcessors, processorPassThrough } from "eslint-merge-processors";
import * as yamlParser from "yaml-eslint-parser";
// src/glob.ts
const sourceGlob = Project.glob({
	fileExtensions: [Project.sourceExtensions()],
	nested: true
});
const jsSourceGlob = Project.glob({
	fileExtensions: [Project.queryExtensions(["javascript", "javascriptreact"])],
	nested: true
});
const jsxSourceGlob = Project.glob({
	fileExtensions: [Project.queryExtensions(["javascriptreact", "typescriptreact"])],
	nested: true
});
const jsonSourceGlob = Project.glob({
	fileExtensions: [[
		".json",
		".json5",
		".jsonc"
	]],
	nested: true
});
const tsSourceGlob = Project.glob({
	fileExtensions: [Project.queryExtensions(["typescript", "typescriptreact"])],
	nested: true
});
const tomlSourceGlob = Project.glob({
	fileExtensions: [[".toml"]],
	nested: true
});
const ymlSourceGlob = Project.glob({
	fileExtensions: [Project.queryExtensions(["yaml"])],
	nested: true
});
// src/type/StylisticConfig.ts
const defaultConfig = {
	enabled: true,
	indent: prettierConfig.tabWidth ?? 2,
	jsx: true,
	quotes: prettierConfig.singleQuote ? "single" : "double",
	semi: prettierConfig.semi ?? true
};
/**
* @namespace
*/
const StylisticConfig = {
	/**
	* Default config
	*/
	default: defaultConfig,
	/**
	* Return a new StylisticConfig from input
	*
	* @param input
	*/
	from(input) {
		return typeof input === "boolean" ? {
			...defaultConfig,
			enabled: input
		} : {
			...defaultConfig,
			...input
		};
	}
};
// src/internal/defaultOptions.ts
/**
* Return a new plugin option object with default values
*
* @param options
*/
function defaultPluginOptions(options) {
	return {
		...options,
		namespace: options.namespace ?? "w5s",
		recommended: options.recommended ?? true,
		stylistic: StylisticConfig.from(options.stylistic ?? true)
	};
}
// src/internal/withDefaultFiles.ts
/**
* withDefaultFiles
*
* @param options The options to process.
* @param defaultFiles The default files to apply.
* @returns An array of strings representing the combined files.
*/
function withDefaultFiles(options, defaultFiles) {
	return typeof options === "function" ? options(defaultFiles) : [...options == null ? [] : options.flat(), ...defaultFiles];
}
// src/config/e18e.ts
const defaultFiles$13 = [sourceGlob];
/**
* @see https://e18e.dev
* @param options
*/
async function e18e(options = {}) {
	const [e18ePlugin] = await Promise.all([interopDefault(import("@e18e/eslint-plugin"))]);
	const { files, modernization = true, moduleReplacements = false, namespace, performanceImprovements = true, rules = {}, stylistic } = defaultPluginOptions(options);
	return [{
		name: `${namespace}/e18e/setup`,
		plugins: { e18e: e18ePlugin }
	}, {
		files: withDefaultFiles(files, defaultFiles$13),
		name: `${namespace}/e18e/rules`,
		rules: {
			...modernization ? e18ePlugin.configs.modernization.rules : {},
			...moduleReplacements ? e18ePlugin.configs.moduleReplacements.rules : {},
			...performanceImprovements ? e18ePlugin.configs.performanceImprovements.rules : {},
			"e18e/prefer-array-at": "off",
			"e18e/prefer-array-from-map": "off",
			"e18e/prefer-array-to-reversed": "off",
			"e18e/prefer-array-to-sorted": "off",
			"e18e/prefer-array-to-spliced": "off",
			"e18e/prefer-spread-syntax": "off",
			...stylistic.enabled ? {} : {},
			...rules
		}
	}];
}
// src/restrictedGlobals.ts
/**
* Default restricted globals used by the ESLint rule no-restricted-globals.
*
* @see https://eslint.org/docs/latest/rules/no-restricted-globals
*/
const restrictedGlobals = Object.freeze([{
	message: "Use Number.isFinite instead https://github.com/airbnb/javascript#standard-library--isfinite",
	name: "isFinite"
}, {
	message: "Use Number.isNaN instead https://github.com/airbnb/javascript#standard-library--isnan",
	name: "isNaN"
}]);
// src/restrictedImportPaths.ts
/**
* This file contains the list of restricted import paths used in the ESLint configuration.
*
* @see https://eslint.org/docs/latest/rules/no-restricted-imports
*/
const restrictedImportPaths = Object.freeze([
	{
		name: "moment",
		message: "Use Temporal, date-fns, or luxon."
	},
	{
		name: "jquery",
		message: "Use native DOM APIs."
	},
	{
		name: "underscore",
		message: "Use native APIs or es-toolkit."
	},
	{
		name: "bluebird",
		message: "Use native Promise."
	},
	{
		name: "request",
		message: "Use fetch or undici."
	},
	{
		name: "request-promise",
		message: "Use fetch or undici."
	},
	{
		name: "node-fetch",
		message: "Use global fetch (Node 18+)."
	},
	{
		name: "isomorphic-fetch",
		message: "Use global fetch."
	},
	{
		name: "whatwg-fetch",
		message: "Use global fetch."
	},
	{
		name: "rxjs/Rx",
		message: "Import from \"rxjs\" or \"rxjs/operators\"."
	}
]);
// src/restrictedSyntax.ts
/**
* Default restricted syntax used by the ESLint rule no-restricted-syntax.
*
* @see https://eslint.org/docs/latest/rules/no-restricted-syntax
*/
const restrictedSyntax = Object.freeze([{
	message: "for...in also walks inherited properties. Use for...of over Object.keys() or Object.entries().",
	selector: "ForInStatement"
}]);
// src/internal/lazy.ts
function lazy(fn) {
	let isSet = false;
	let value;
	return () => {
		if (!isSet) {
			value = fn();
			isSet = true;
		}
		return value;
	};
}
// src/rules/airbnb-base/bestPractices.ts
const bestPractices = () => ({
	"accessor-pairs": "off",
	"array-callback-return": ["error", { allowImplicit: true }],
	"block-scoped-var": "error",
	"class-methods-use-this": ["error", { exceptMethods: [] }],
	"complexity": ["off", 20],
	"consistent-return": "error",
	"curly": ["error", "multi-line"],
	"default-case": ["error", { commentPattern: "^no default$" }],
	"default-case-last": "error",
	"default-param-last": "error",
	"dot-notation": ["error", { allowKeywords: true }],
	"eqeqeq": [
		"error",
		"always",
		{ null: "ignore" }
	],
	"grouped-accessor-pairs": "error",
	"guard-for-in": "error",
	"max-classes-per-file": ["error", 1],
	"no-alert": "warn",
	"no-caller": "error",
	"no-case-declarations": "error",
	"no-constructor-return": "error",
	"no-div-regex": "off",
	"no-else-return": ["error", { allowElseIf: false }],
	"no-empty-function": ["error", { allow: [
		"arrowFunctions",
		"functions",
		"methods"
	] }],
	"no-empty-pattern": "error",
	"no-empty-static-block": "off",
	"no-eq-null": "off",
	"no-eval": "error",
	"no-extend-native": "error",
	"no-extra-bind": "error",
	"no-extra-label": "error",
	"no-fallthrough": "error",
	"no-floating-decimal": "error",
	"no-global-assign": ["error", { exceptions: [] }],
	"no-implicit-coercion": ["off", {
		allow: [],
		boolean: false,
		number: true,
		string: true
	}],
	"no-implicit-globals": "off",
	"no-implied-eval": "error",
	"no-invalid-this": "off",
	"no-iterator": "error",
	"no-labels": ["error", {
		allowLoop: false,
		allowSwitch: false
	}],
	"no-lone-blocks": "error",
	"no-loop-func": "error",
	"no-magic-numbers": ["off", {
		detectObjects: false,
		enforceConst: true,
		ignore: [],
		ignoreArrayIndexes: true
	}],
	"no-multi-str": "error",
	"no-native-reassign": "off",
	"no-new": "error",
	"no-new-func": "error",
	"no-new-wrappers": "error",
	"no-nonoctal-decimal-escape": "error",
	"no-object-constructor": "off",
	"no-octal": "error",
	"no-octal-escape": "error",
	"no-param-reassign": ["error", {
		ignorePropertyModificationsFor: [
			"acc",
			"accumulator",
			"e",
			"ctx",
			"context",
			"req",
			"request",
			"res",
			"response",
			"$scope",
			"staticContext"
		],
		props: true
	}],
	"no-proto": "error",
	"no-redeclare": "error",
	"no-restricted-properties": [
		"error",
		{
			message: "arguments.callee is deprecated",
			object: "arguments",
			property: "callee"
		},
		{
			message: "Please use Number.isFinite instead",
			object: "global",
			property: "isFinite"
		},
		{
			message: "Please use Number.isFinite instead",
			object: "self",
			property: "isFinite"
		},
		{
			message: "Please use Number.isFinite instead",
			object: "window",
			property: "isFinite"
		},
		{
			message: "Please use Number.isNaN instead",
			object: "global",
			property: "isNaN"
		},
		{
			message: "Please use Number.isNaN instead",
			object: "self",
			property: "isNaN"
		},
		{
			message: "Please use Number.isNaN instead",
			object: "window",
			property: "isNaN"
		},
		{
			message: "Please use Object.defineProperty instead.",
			property: "__defineGetter__"
		},
		{
			message: "Please use Object.defineProperty instead.",
			property: "__defineSetter__"
		},
		{
			message: "Use the exponentiation operator (**) instead.",
			object: "Math",
			property: "pow"
		}
	],
	"no-return-assign": ["error", "always"],
	"no-return-await": "error",
	"no-script-url": "error",
	"no-self-assign": ["error", { props: true }],
	"no-self-compare": "error",
	"no-sequences": "error",
	"no-throw-literal": "error",
	"no-unmodified-loop-condition": "off",
	"no-unused-expressions": ["error", {
		allowShortCircuit: false,
		allowTaggedTemplates: false,
		allowTernary: false
	}],
	"no-unused-labels": "error",
	"no-useless-call": "off",
	"no-useless-catch": "error",
	"no-useless-concat": "error",
	"no-useless-escape": "error",
	"no-useless-return": "error",
	"no-void": "error",
	"no-warning-comments": ["off", {
		location: "start",
		terms: [
			"todo",
			"fixme",
			"xxx"
		]
	}],
	"no-with": "error",
	"prefer-named-capture-group": "off",
	"prefer-object-has-own": "off",
	"prefer-promise-reject-errors": ["error", { allowEmptyReject: true }],
	"prefer-regex-literals": ["error", { disallowRedundantWrapping: true }],
	"radix": "error",
	"require-await": "off",
	"require-unicode-regexp": "off",
	"vars-on-top": "error",
	"wrap-iife": [
		"error",
		"outside",
		{ functionPrototypeMethods: false }
	],
	"yoda": "error"
});
// src/rules/airbnb-base/errors.ts
const errors = () => ({
	"for-direction": "error",
	"getter-return": ["error", { allowImplicit: true }],
	"no-async-promise-executor": "error",
	"no-await-in-loop": "error",
	"no-compare-neg-zero": "error",
	"no-cond-assign": ["error", "always"],
	"no-console": "warn",
	"no-constant-binary-expression": "off",
	"no-constant-condition": "warn",
	"no-control-regex": "error",
	"no-debugger": "error",
	"no-dupe-args": "error",
	"no-dupe-else-if": "error",
	"no-dupe-keys": "error",
	"no-duplicate-case": "error",
	"no-empty": "error",
	"no-empty-character-class": "error",
	"no-ex-assign": "error",
	"no-extra-boolean-cast": "error",
	"no-extra-semi": "error",
	"no-func-assign": "error",
	"no-import-assign": "error",
	"no-inner-declarations": "error",
	"no-invalid-regexp": "error",
	"no-irregular-whitespace": "error",
	"no-loss-of-precision": "error",
	"no-misleading-character-class": "error",
	"no-negated-in-lhs": "off",
	"no-new-native-nonconstructor": "off",
	"no-obj-calls": "error",
	"no-promise-executor-return": "error",
	"no-prototype-builtins": "error",
	"no-regex-spaces": "error",
	"no-setter-return": "error",
	"no-sparse-arrays": "error",
	"no-template-curly-in-string": "error",
	"no-unexpected-multiline": "error",
	"no-unreachable": "error",
	"no-unreachable-loop": ["error", { ignore: [] }],
	"no-unsafe-finally": "error",
	"no-unsafe-negation": "error",
	"no-unsafe-optional-chaining": ["error", { disallowArithmeticOperators: true }],
	"no-unused-private-class-members": "off",
	"no-useless-backreference": "error",
	"require-atomic-updates": "off",
	"use-isnan": "error",
	"valid-jsdoc": "off",
	"valid-typeof": ["error", { requireStringLiterals: true }]
});
// src/rules/airbnb-base/es6.ts
const es6 = () => ({
	"constructor-super": "error",
	"no-class-assign": "error",
	"no-confusing-arrow": ["error", { allowParens: true }],
	"no-const-assign": "error",
	"no-dupe-class-members": "error",
	"no-duplicate-imports": "off",
	"no-new-symbol": "error",
	"no-restricted-exports": ["error", { restrictedNamedExports: ["default", "then"] }],
	"no-restricted-imports": ["off", {
		paths: [],
		patterns: []
	}],
	"no-this-before-super": "error",
	"no-useless-computed-key": "error",
	"no-useless-constructor": "error",
	"no-useless-rename": ["error", {
		ignoreDestructuring: false,
		ignoreExport: false,
		ignoreImport: false
	}],
	"no-var": "error",
	"prefer-const": ["error", {
		destructuring: "any",
		ignoreReadBeforeAssign: true
	}],
	"prefer-numeric-literals": "error",
	"prefer-reflect": "off",
	"prefer-rest-params": "error",
	"prefer-spread": "error",
	"prefer-template": "error",
	"require-yield": "error",
	"symbol-description": "error"
});
// src/rules/airbnb-base/overrides.ts
const overrides = () => ({
	"class-methods-use-this": "off",
	"default-case": "off",
	"no-console": "error",
	"no-nested-ternary": "off",
	"no-param-reassign": ["error", { props: false }],
	"no-underscore-dangle": "off",
	"no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
	"no-use-before-define": ["error", "nofunc"],
	"no-void": ["error", { allowAsStatement: true }]
});
// src/rules/airbnb-base/strict.ts
const strict = () => ({ strict: ["error", "never"] });
// src/rules/airbnb-base/variables.ts
const variables = () => ({
	"init-declarations": "off",
	"no-catch-shadow": "off",
	"no-delete-var": "error",
	"no-label-var": "error",
	"no-restricted-globals": [
		"error",
		{
			message: "Use Number.isFinite instead https://github.com/airbnb/javascript#standard-library--isfinite",
			name: "isFinite"
		},
		{
			message: "Use Number.isNaN instead https://github.com/airbnb/javascript#standard-library--isnan",
			name: "isNaN"
		}
	],
	"no-shadow": "error",
	"no-shadow-restricted-names": "error",
	"no-undef": "error",
	"no-undef-init": "error",
	"no-undefined": "off",
	"no-unused-vars": ["error", {
		args: "after-used",
		ignoreRestSiblings: true,
		vars: "all"
	}],
	"no-use-before-define": ["error", {
		classes: true,
		functions: true,
		variables: true
	}]
});
// src/rules/esRules.ts
const esRules = lazy(() => ({
	...bestPractices(),
	...errors(),
	...es6(),
	...strict(),
	...variables(),
	...overrides()
}));
// src/config/es.ts
const defaultFiles$12 = [jsSourceGlob];
async function es(options) {
	const { defaultRestrictedGlobals = restrictedGlobals, defaultRestrictedImportPaths = restrictedImportPaths, defaultRestrictedSyntax = restrictedSyntax, namespace, recommended, restrictedImportPaths: paths, rules = {} } = defaultPluginOptions(options);
	const resolvedGlobals = typeof options.restrictedGlobals === "function" ? options.restrictedGlobals(defaultRestrictedGlobals) : options.restrictedGlobals ?? defaultRestrictedGlobals;
	const resolvedPaths = typeof paths === "function" ? paths(defaultRestrictedImportPaths) : paths ?? defaultRestrictedImportPaths;
	const resolvedSyntax = typeof options.restrictedSyntax === "function" ? options.restrictedSyntax(defaultRestrictedSyntax) : options.restrictedSyntax ?? defaultRestrictedSyntax;
	return [
		{
			languageOptions: {
				ecmaVersion: Project.ecmaVersion(),
				globals: {
					...globals.browser,
					...globals[`es${Project.ecmaVersion()}`],
					...globals.node,
					__DEV__: "readonly",
					__PROD__: "readonly",
					__TEST__: "readonly",
					document: "readonly",
					navigator: "readonly",
					window: "readonly"
				},
				parserOptions: {
					ecmaFeatures: { jsx: true },
					ecmaVersion: Project.ecmaVersion(),
					sourceType: "module"
				},
				sourceType: "module"
			},
			linterOptions: { reportUnusedDisableDirectives: true },
			name: `${namespace}/es/setup`
		},
		{
			files: [sourceGlob],
			name: `${namespace}/source/restricted-rules`,
			rules: {
				"no-restricted-globals": ["error", ...resolvedGlobals],
				"no-restricted-imports": ["error", { paths: resolvedPaths }],
				"no-restricted-syntax": ["error", ...resolvedSyntax]
			}
		},
		{
			files: defaultFiles$12,
			name: `${namespace}/es/rules`,
			rules: {
				...recommended ? es.recommended : {},
				...rules
			}
		}
	];
}
/**
* Recommended rules
*/
es.recommended = {
	...eslintConfig.configs.recommended.rules,
	...esRules()
};
// src/config/github-actions.ts
const fallbackFiles = [
	".github/workflows/*.{yml,yaml}",
	"**/action.{yml,yaml}",
	".github/dependabot.{yml,yaml}"
];
async function githubActions(options = {}) {
	const [githubActionsPlugin] = await Promise.all([interopDefault(import("eslint-plugin-github-actions-2"))]);
	const { files, namespace, recommended, rules = {}, stylistic } = defaultPluginOptions(options);
	const recommendedConfig = githubActionsPlugin.configs.recommended;
	const stylisticConfig = githubActionsPlugin.configs.stylistic;
	const defaultFiles = (recommendedConfig.files ?? fallbackFiles).flat();
	return [{
		name: `${namespace}/github-actions/setup`,
		plugins: { "github-actions": githubActionsPlugin }
	}, {
		files: withDefaultFiles(files, defaultFiles),
		languageOptions: recommendedConfig.languageOptions,
		name: `${namespace}/github-actions/rules`,
		rules: {
			...recommended ? recommendedConfig.rules : {},
			...stylistic.enabled ? {
				...stylisticConfig.rules,
				"github-actions/action-name-casing": "off",
				"github-actions/step-name-casing": "off"
			} : {},
			...rules
		}
	}];
}
// src/config/ignores.ts
async function ignores(options = {}) {
	return [await eslintIgnores(options)];
}
// src/config/imports.ts
async function imports(options = {}) {
	const { namespace, recommended, rules = {}, stylistic } = defaultPluginOptions(options);
	const [importPlugin] = await Promise.all([interopDefault(import("eslint-plugin-import"))]);
	return [{
		name: `${namespace}/import/setup`,
		plugins: { import: importPlugin }
	}, {
		name: `${namespace}/import/rules`,
		rules: {
			...recommended ? imports.recommended : {},
			...stylistic.enabled ? imports.stylistic : {},
			...rules
		}
	}];
}
/**
* Recommended rules
*/
imports.recommended = {
	"import/first": "error",
	"import/no-duplicates": "error",
	"import/no-mutable-exports": "error",
	"import/no-named-default": "error"
};
/**
* Stylistic rules
*/
imports.stylistic = { "import/newline-after-import": ["error", { count: 1 }] };
// src/config/jsdoc.ts
const defaultJsFiles = [jsSourceGlob];
const defaultTsFiles = [tsSourceGlob];
async function jsdoc(options = {}) {
	const [jsdocPlugin] = await Promise.all([interopDefault(import("eslint-plugin-jsdoc"))]);
	const { files, namespace, recommended, rules = {}, stylistic } = defaultPluginOptions(options);
	const recommendedRules = recommended ? jsdocPlugin.configs["flat/recommended-typescript-flavor"].rules : {};
	const stylisticRules = stylistic.enabled ? {
		...jsdocPlugin.configs["flat/stylistic-typescript-flavor"].rules,
		"jsdoc/check-alignment": "warn",
		"jsdoc/multiline-blocks": "warn",
		"jsdoc/tag-lines": [
			"warn",
			"any",
			{ startLines: 1 }
		]
	} : {};
	return [
		{
			name: `${namespace}/jsdoc/setup`,
			plugins: { jsdoc: jsdocPlugin }
		},
		{
			files: withDefaultFiles(files, defaultJsFiles),
			name: `${namespace}/jsdoc/rules-js`,
			rules: {
				...recommendedRules,
				...recommended ? {
					"jsdoc/no-undefined-types": "off",
					"jsdoc/require-hyphen-before-param-description": ["warn", "always"],
					"jsdoc/require-jsdoc": "off",
					"jsdoc/require-param-description": "off",
					"jsdoc/require-param-type": "off",
					"jsdoc/require-returns": "off",
					"jsdoc/require-returns-type": "off",
					"jsdoc/valid-types": "off"
				} : {},
				...stylisticRules,
				...rules
			},
			settings: { jsdoc: { mode: "typescript" } }
		},
		{
			files: withDefaultFiles(files, defaultTsFiles),
			name: `${namespace}/jsdoc/rules-ts`,
			rules: {
				...recommendedRules,
				...recommended ? {
					"jsdoc/no-types": "warn",
					"jsdoc/no-undefined-types": "off",
					"jsdoc/require-hyphen-before-param-description": ["warn", "always"],
					"jsdoc/require-jsdoc": "off",
					"jsdoc/require-param-description": "off",
					"jsdoc/require-param-type": "off",
					"jsdoc/require-returns": "off",
					"jsdoc/require-returns-type": "off",
					"jsdoc/valid-types": "off"
				} : {},
				...stylisticRules,
				...rules
			},
			settings: { jsdoc: { mode: "typescript" } }
		}
	];
}
// src/internal/withSchema.ts
async function withSchema(options) {
	const enabled = typeof options === "boolean" ? options : options?.enabled ?? true;
	return {
		plugins: { schema: await interopDefault(import("eslint-plugin-json-schema-validator-2")) },
		rules: enabled ? { "schema/no-invalid": "error" } : {}
	};
}
// src/config/jsonc.ts
const defaultFiles$11 = [jsonSourceGlob];
async function jsonc(options = {}) {
	const [jsoncPlugin, jsoncParser] = await Promise.all([interopDefault(import("eslint-plugin-jsonc")), interopDefault(import("jsonc-eslint-parser"))]);
	const { files, namespace, recommended, rules = {}, stylistic } = defaultPluginOptions(options);
	const schemaConfig = await withSchema(options.schema);
	return [
		{
			name: `${namespace}/jsonc/setup`,
			plugins: {
				jsonc: jsoncPlugin,
				...schemaConfig.plugins
			}
		},
		{
			files: withDefaultFiles(files, defaultFiles$11),
			languageOptions: { parser: jsoncParser },
			name: `${namespace}/jsonc/rules`,
			rules: {
				...recommended ? jsoncPlugin.configs["flat/recommended-with-json"][0]?.rules : {},
				...schemaConfig.rules,
				...stylistic.enabled ? {
					"jsonc/array-bracket-spacing": ["error", "never"],
					"jsonc/comma-dangle": ["error", "never"],
					"jsonc/comma-style": ["error", "last"],
					"jsonc/indent": ["error", stylistic.indent],
					"jsonc/key-spacing": ["error", {
						afterColon: true,
						beforeColon: false
					}],
					"jsonc/object-curly-newline": ["error", {
						consistent: true,
						multiline: true
					}],
					"jsonc/object-curly-spacing": ["error", "always"],
					"jsonc/object-property-newline": ["error", { allowMultiplePropertiesPerLine: true }],
					"jsonc/quote-props": "error",
					"jsonc/quotes": "error"
				} : {},
				...rules
			}
		},
		stylistic.enabled ? sortPackageJson(namespace) : {},
		stylistic.enabled ? sortTsconfigJson(namespace) : {}
	];
}
function sortPackageJson(namespace) {
	return {
		files: ["**/package.json"],
		name: `${namespace}/jsonc/sort-package-json`,
		rules: { "jsonc/sort-keys": [
			"error",
			{
				order: [
					"$schema",
					"name",
					"displayName",
					"version",
					"private",
					"description",
					"categories",
					"keywords",
					"homepage",
					"bugs",
					"repository",
					"funding",
					"license",
					"qna",
					"author",
					"maintainers",
					"contributors",
					"publisher",
					"sideEffects",
					"type",
					"imports",
					"exports",
					"main",
					"svelte",
					"umd:main",
					"jsdelivr",
					"unpkg",
					"module",
					"source",
					"jsnext:main",
					"browser",
					"react-native",
					"types",
					"typesVersions",
					"typings",
					"style",
					"example",
					"examplestyle",
					"assets",
					"bin",
					"man",
					"directories",
					"files",
					"workspaces",
					"binary",
					"scripts",
					"betterScripts",
					"contributes",
					"activationEvents",
					"husky",
					"simple-git-hooks",
					"pre-commit",
					"commitlint",
					"config",
					"nodemonConfig",
					"browserify",
					"babel",
					"browserslist",
					"xo",
					"prettier",
					"eslintConfig",
					"eslintIgnore",
					"npmpackagejsonlint",
					"release",
					"remarkConfig",
					"stylelint",
					"ava",
					"jest",
					"mocha",
					"nyc",
					"tap",
					"resolutions",
					"dependencies",
					"devDependencies",
					"dependenciesMeta",
					"peerDependencies",
					"peerDependenciesMeta",
					"optionalDependencies",
					"bundledDependencies",
					"bundleDependencies",
					"extensionPack",
					"extensionDependencies",
					"flat",
					"packageManager",
					"engines",
					"engineStrict",
					"volta",
					"languageName",
					"os",
					"cpu",
					"preferGlobal",
					"publishConfig",
					"icon",
					"badges",
					"galleryBanner",
					"preview",
					"markdown"
				],
				pathPattern: "^$"
			},
			{
				order: ["url", "email"],
				pathPattern: `^bugs$`
			},
			...[
				"repository",
				"funding",
				"license",
				"author"
			].map((key) => ({
				order: [
					"type",
					"name",
					"email",
					"url"
				],
				pathPattern: `^${key}$`
			})),
			...["scripts", "betterScripts"].map((key) => ({
				order: { type: "asc" },
				pathPattern: `^${key}$`
			})),
			...[
				"bin",
				"contributes",
				"commitlint",
				"config",
				"nodemonConfig",
				"browserify",
				"babel",
				"xo",
				"release",
				"remarkConfig",
				"ava",
				"jest",
				"mocha",
				"nyc",
				"tap",
				"resolutions",
				"engines",
				"engineStrict",
				"preferGlobal",
				"publishConfig",
				"galleryBanner"
			].map((key) => ({
				order: { type: "asc" },
				pathPattern: `^${key}$`
			})),
			{
				order: { type: "asc" },
				pathPattern: "^(?:dev|peer|optional|bundled|extension)?[Dd]ependencies$"
			},
			{
				order: [
					"types",
					"require",
					"import"
				],
				pathPattern: "^exports.*$"
			}
		] }
	};
}
function sortTsconfigJson(namespace) {
	return {
		files: ["**/tsconfig*.json"],
		name: `${namespace}/jsonc/sort-tsconfig`,
		rules: { "jsonc/sort-keys": [
			"error",
			{
				order: [
					"$schema",
					"display",
					"extends",
					"compilerOptions",
					"include",
					"exclude",
					"files",
					"references"
				],
				pathPattern: "^$"
			},
			{
				order: { type: "asc" },
				pathPattern: ".*"
			}
		] }
	};
}
// src/config/jsx.ts
const defaultFiles$10 = [jsxSourceGlob];
async function jsx(options = {}) {
	const { files, jsxA11y = false, namespace, recommended, rules = {} } = defaultPluginOptions(options);
	const [jsxA11yPlugin] = await Promise.all([jsxA11y ? interopDefault(import("eslint-plugin-jsx-a11y")) : void 0]);
	return [{
		languageOptions: {
			parserOptions: { ecmaFeatures: { jsx: true } },
			sourceType: "module"
		},
		name: `${namespace}/jsx/setup`,
		plugins: { ...jsxA11yPlugin ? { "jsx-a11y": jsxA11yPlugin } : {} }
	}, {
		files: withDefaultFiles(files, defaultFiles$10),
		name: `${namespace}/jsx/rules`,
		rules: {
			...recommended && jsxA11yPlugin != null ? jsxA11yPlugin.configs.recommended.rules : {},
			...rules
		}
	}];
}
// src/rules/looseRules.ts
const looseRules = lazy(() => {
	return Object.assign(ESLintConfig.renameRules(tsPlugin.configs["disable-type-checked"].rules, { "@typescript-eslint": "ts" }), {
		"e18e/prefer-static-regex": "off",
		"ts/explicit-function-return-type": "off",
		"ts/explicit-module-boundary-types": "off",
		"ts/no-empty-function": "off",
		"ts/no-explicit-any": "off",
		"ts/no-namespace": "off",
		"ts/no-non-null-assertion": "off",
		"ts/no-unsafe-argument": "off",
		"ts/no-unsafe-assignment": "off",
		"ts/no-unsafe-call": "off",
		"ts/no-unsafe-member-access": "off",
		"ts/no-unsafe-return": "off",
		"ts/no-use-before-define": "off",
		"ts/require-await": "off",
		"ts/unbound-method": "off"
	});
});
// src/config/markdown.ts
const defaultFiles$9 = [Project.glob({
	fileExtensions: [Project.queryExtensions(["markdown"])],
	nested: true
})];
async function markdown(options = {}) {
	const [markdownPlugin] = await Promise.all([interopDefault(import("@eslint/markdown"))]);
	const { files, language = "markdown/gfm", languageOptions, namespace, recommended, rules: allRules = {}, stylistic } = defaultPluginOptions(options);
	const { rules, schemaRules } = splitSchemaRules(allRules);
	const resolvedFiles = withDefaultFiles(files, defaultFiles$9);
	const schemaConfig = await withSchema(options.schema);
	const resolvedLanguageOptions = {
		frontmatter: "yaml",
		...languageOptions
	};
	const frontmatterSchemaEnabled = Object.keys(schemaConfig.rules).length > 0 && resolvedLanguageOptions.frontmatter === "yaml";
	return [
		{
			name: `${namespace}/markdown/setup`,
			plugins: {
				markdown: markdownPlugin,
				...schemaConfig.plugins
			}
		},
		{
			files: resolvedFiles,
			language,
			languageOptions: resolvedLanguageOptions,
			name: `${namespace}/markdown/rules`,
			processor: mergeProcessors([
				markdownPlugin.processors.markdown,
				...frontmatterSchemaEnabled ? [schemaConfig.plugins.schema.processors.frontmatter] : [],
				processorPassThrough
			]),
			rules: {
				...recommended ? markdownPlugin.configs.recommended.at(0)?.rules : {},
				...recommended ? { "markdown/no-multiple-h1": ["error", { frontmatterTitle: "" }] } : {},
				"style/spaced-comment": "off",
				...stylistic.enabled ? {} : {},
				...rules
			}
		},
		{
			files: resolvedFiles.map((f) => `${f}/**/*.frontmatter.yaml`),
			languageOptions: { parser: yamlParser },
			name: `${namespace}/markdown/frontmatter`,
			rules: frontmatterSchemaEnabled ? {
				"no-irregular-whitespace": "off",
				"no-unused-vars": "off",
				"spaced-comment": "off",
				"style/eol-last": "off",
				"style/no-multiple-empty-lines": "off",
				...schemaConfig.rules,
				...schemaRules
			} : {}
		},
		{
			files: resolvedFiles.map((f) => `${f}/${sourceGlob}`),
			languageOptions: { parserOptions: {
				project: false,
				projectService: false
			} },
			name: `${namespace}/markdown/embed-code`,
			rules: {
				...looseRules(),
				"no-alert": "off",
				"no-console": "off",
				"no-labels": "off",
				"no-lone-blocks": "off",
				"no-restricted-syntax": "off",
				"no-undef": "off",
				"no-unused-expressions": "off",
				"no-unused-labels": "off",
				"no-unused-vars": "off",
				"node/prefer-global/process": "off",
				"style/eol-last": "off",
				"ts/consistent-type-imports": "off",
				"ts/no-redeclare": "off",
				"ts/no-require-imports": "off",
				"ts/no-unused-expressions": "off",
				"ts/no-unused-vars": "off",
				"unicode-bom": "off",
				"unused-imports/no-unused-imports": "off",
				"unused-imports/no-unused-vars": "off"
			}
		}
	];
}
function splitSchemaRules(allRules) {
	const rules = {};
	const schemaRules = {};
	for (const [name, value] of Object.entries(allRules)) (name.startsWith("schema/") ? schemaRules : rules)[name] = value;
	return {
		rules,
		schemaRules
	};
}
// src/config/next.ts
const defaultFiles$8 = [sourceGlob];
async function next(options = {}) {
	const [nextPlugin] = await Promise.all([interopDefault(import("@next/eslint-plugin-next"))]);
	const { files, recommended, rules = {} } = options;
	return [{
		name: "w5s/next/setup",
		plugins: { next: nextPlugin }
	}, {
		files: withDefaultFiles(files, defaultFiles$8),
		languageOptions: {
			parserOptions: { ecmaFeatures: { jsx: true } },
			sourceType: "module"
		},
		name: "w5s/next/rules",
		rules: {
			...recommended ? ESLintConfig.renameRules(nextPlugin.configs.recommended.rules ?? {}, { "@next/next": "next" }) : {},
			...recommended ? ESLintConfig.renameRules(nextPlugin.configs["core-web-vitals"].rules ?? {}, { "@next/next": "next" }) : {},
			...rules
		},
		settings: { react: { version: "detect" } }
	}];
}
// src/config/node.ts
async function node(options = {}) {
	const [nodePlugin] = await Promise.all([interopDefault(import("eslint-plugin-n"))]);
	const { namespace, recommended, rules = {} } = defaultPluginOptions(options);
	return [{
		name: `${namespace}/node/setup`,
		plugins: { node: nodePlugin }
	}, {
		name: `${namespace}/node/rules`,
		rules: {
			...recommended ? {
				"node/no-deprecated-api": "error",
				"node/no-exports-assign": "error",
				"node/no-new-require": "error",
				"node/no-path-concat": "error",
				"node/prefer-global/buffer": ["error", "never"],
				"node/prefer-global/console": ["error", "always"],
				"node/prefer-global/url": ["error", "always"],
				"node/prefer-global/url-search-params": ["error", "always"],
				"node/process-exit-as-throw": "error"
			} : {},
			...rules
		}
	}];
}
// src/config/perfectionist.ts
const defaultFiles$7 = [sourceGlob];
async function perfectionist(options = {}) {
	const [perfectionistPlugin] = await Promise.all([interopDefault(import("eslint-plugin-perfectionist"))]);
	const { files, namespace, recommended, rules = {}, stylistic } = defaultPluginOptions(options);
	return [{
		name: `${namespace}/perfectionist/setup`,
		plugins: { perfectionist: perfectionistPlugin }
	}, {
		files: withDefaultFiles(files, defaultFiles$7),
		name: `${namespace}/perfectionist/rules`,
		rules: {
			...recommended ? perfectionistPlugin.configs["recommended-natural"].rules : {},
			...stylistic.enabled ? {} : {},
			...rules
		}
	}];
}
// src/config/react.ts
const defaultFiles$6 = [sourceGlob];
async function react(options = {}) {
	const [reactPlugin] = await Promise.all([interopDefault(import("@eslint-react/eslint-plugin"))]);
	const { files, namespace, recommended, rules = {} } = defaultPluginOptions(options);
	return [{
		name: `${namespace}/react/setup`,
		plugins: { react: reactPlugin }
	}, {
		files: withDefaultFiles(files, defaultFiles$6),
		languageOptions: {
			parserOptions: { ecmaFeatures: { jsx: true } },
			sourceType: "module"
		},
		name: `${namespace}/react/rules`,
		rules: {
			...recommended ? ESLintConfig.renameRules(reactPlugin.configs.recommended.rules, { "@eslint-react": "react" }) : {},
			...rules
		}
	}];
}
// src/config/regexp.ts
const defaultFiles$5 = [sourceGlob];
async function regexp(options = {}) {
	const regexPlugin = await interopDefault(import("eslint-plugin-regexp"));
	const { files, namespace, recommended, rules = {}, stylistic } = defaultPluginOptions(options);
	return [{
		name: `${namespace}/regexp/setup`,
		plugins: { regex: regexPlugin }
	}, {
		files: withDefaultFiles(files, defaultFiles$5),
		name: `${namespace}/regexp/rules`,
		rules: {
			...recommended ? regexPlugin.configs?.["flat/recommended"]?.rules ?? {} : {},
			...stylistic ? {} : {},
			...rules
		}
	}];
}
// src/config/stylistic.ts
async function stylistic(options = {}) {
	const [stylisticPlugin] = await Promise.all([interopDefault(import("@stylistic/eslint-plugin"))]);
	const { namespace, rules = {} } = defaultPluginOptions(options);
	const { enabled: stylisticEnabled, indent, jsx, quotes, semi } = StylisticConfig.from(options);
	const config = stylisticEnabled ? stylisticPlugin.configs.customize({
		indent,
		jsx,
		pluginName: "style",
		quotes,
		semi
	}) : { rules: {} };
	return [{
		name: `${namespace}/style/setup`,
		plugins: { style: stylisticPlugin }
	}, {
		name: `${namespace}/style/rules`,
		rules: {
			...stylisticEnabled ? {
				...config.rules,
				"style/arrow-parens": ["error", "always"],
				"style/brace-style": ["error", "1tbs"],
				"style/jsx-one-expression-per-line": ["error", { allow: "single-line" }],
				"style/operator-linebreak": [
					"error",
					"after",
					{ overrides: {
						":": "before",
						"?": "before",
						"|": "before",
						"|>": "before"
					} }
				],
				"style/quotes": [
					"error",
					quotes ?? StylisticConfig.default.quotes,
					{
						allowTemplateLiterals: "always",
						avoidEscape: true
					}
				]
			} : {},
			...rules
		}
	}];
}
// src/config/test.ts
const defaultFiles$4 = Project.extensionsToTestGlob(Project.sourceExtensions());
async function test(options = {}) {
	const [vitestPlugin] = await Promise.all([interopDefault(import("@vitest/eslint-plugin"))]);
	const { files, namespace, recommended, rules = {}, stylistic } = defaultPluginOptions(options);
	return [{
		name: `${namespace}/test/setup`,
		plugins: { test: vitestPlugin }
	}, {
		files: withDefaultFiles(files, defaultFiles$4),
		name: `${namespace}/test/rules`,
		rules: {
			...recommended ? {
				...ESLintConfig.renameRules(vitestPlugin.configs.recommended.rules, { vitest: "test" }),
				...looseRules(),
				"test/expect-expect": ["error", { assertFunctionNames: ["expect*", "assert*"] }],
				"test/valid-title": ESLintConfig.fixme(void 0)
			} : {},
			...stylistic.enabled ? {} : {},
			...rules
		}
	}];
}
// src/config/toml.ts
const defaultFiles$3 = [tomlSourceGlob];
async function toml(options = {}) {
	const tomlPlugin = await interopDefault(import("eslint-plugin-toml"));
	const { files, namespace, recommended, rules = {}, stylistic } = defaultPluginOptions(options);
	const recommendedRules = tomlPlugin.configs.recommended.at(-1)?.rules;
	const standardRules = tomlPlugin.configs.standard.at(-1)?.rules;
	const schemaConfig = await withSchema(options.schema);
	return [{
		name: `${namespace}/toml/setup`,
		plugins: {
			toml: tomlPlugin,
			...schemaConfig.plugins
		}
	}, {
		files: withDefaultFiles(files, defaultFiles$3),
		language: "toml/toml",
		name: `${namespace}/toml/rules`,
		rules: {
			"no-irregular-whitespace": "off",
			"spaced-comment": "off",
			...recommended ? recommendedRules : {},
			...schemaConfig.rules,
			...stylistic.enabled ? standardRules : {},
			...!recommended && stylistic.enabled ? {
				"toml/no-unreadable-number-separator": "off",
				"toml/precision-of-fractional-seconds": "off",
				"toml/precision-of-integer": "off",
				"toml/vue-custom-block/no-parsing-error": "off"
			} : {},
			...rules
		}
	}];
}
// src/rules/tsRules.ts
const tsRules = lazy(() => {
	const baseRules = esRules();
	return ESLintConfig.renameRules({
		"@typescript-eslint/ban-ts-comment": ["warn", {
			"minimumDescriptionLength": 3,
			"ts-check": false,
			"ts-expect-error": "allow-with-description",
			"ts-ignore": "allow-with-description",
			"ts-nocheck": true
		}],
		"@typescript-eslint/default-param-last": baseRules["default-param-last"],
		"@typescript-eslint/explicit-function-return-type": "off",
		"@typescript-eslint/explicit-module-boundary-types": "off",
		"@typescript-eslint/no-dupe-class-members": baseRules["no-dupe-class-members"],
		"@typescript-eslint/no-empty-function": baseRules["no-empty-function"],
		"@typescript-eslint/no-empty-interface": ["error", { allowSingleExtends: true }],
		"@typescript-eslint/no-empty-object-type": "off",
		"@typescript-eslint/no-explicit-any": "off",
		"@typescript-eslint/no-loop-func": baseRules["no-loop-func"],
		"@typescript-eslint/no-loss-of-precision": baseRules["no-loss-of-precision"],
		"@typescript-eslint/no-magic-numbers": baseRules["no-magic-numbers"],
		"@typescript-eslint/no-misused-new": "error",
		"@typescript-eslint/no-misused-promises": ["error", { checksVoidReturn: false }],
		"@typescript-eslint/no-namespace": "off",
		"@typescript-eslint/no-non-null-assertion": "error",
		"@typescript-eslint/no-redeclare": ESLintConfig.fixme(baseRules["no-redeclare"]),
		"@typescript-eslint/no-require-imports": "error",
		"@typescript-eslint/no-shadow": baseRules["no-shadow"],
		"@typescript-eslint/no-this-alias": "error",
		"@typescript-eslint/no-unused-expressions": baseRules["no-unused-expressions"],
		"@typescript-eslint/no-unused-vars": baseRules["no-unused-vars"],
		"@typescript-eslint/no-use-before-define": baseRules["no-use-before-define"],
		"@typescript-eslint/no-useless-constructor": baseRules["no-useless-constructor"],
		"@typescript-eslint/no-wrapper-object-types": "error",
		"@typescript-eslint/prefer-namespace-keyword": "error",
		"@typescript-eslint/require-await": baseRules["require-await"],
		"@typescript-eslint/triple-slash-reference": "error"
	}, { "@typescript-eslint": "ts" });
});
// src/config/ts.ts
const tsRenameMap = { "@typescript-eslint": "ts" };
const defaultFiles$2 = [tsSourceGlob];
async function ts(options = {}) {
	const [tsPlugin, tsParser] = await Promise.all([interopDefault(import("@typescript-eslint/eslint-plugin")), interopDefault(import("@typescript-eslint/parser"))]);
	const { files, namespace, parserOptions = {}, recommended, rules = {}, stylistic, tsconfigPath = "./tsconfig.json", typeChecked = true } = defaultPluginOptions(options);
	const tsCustomRules = tsRules();
	const resolvedFiles = withDefaultFiles(files, defaultFiles$2);
	return [{
		name: `${namespace}/ts/setup`,
		plugins: { ts: tsPlugin }
	}, {
		files: resolvedFiles,
		languageOptions: {
			parser: tsParser,
			parserOptions: {
				sourceType: "module",
				...typeChecked ? {
					projectService: {
						allowDefaultProject: ["./*.js"],
						defaultProject: tsconfigPath
					},
					tsconfigRootDir: process.cwd()
				} : {},
				...parserOptions
			}
		},
		name: `${namespace}/ts/rules`,
		rules: {
			...recommended ? ESLintConfig.renameRules(tsPlugin.configs["eslint-recommended"].overrides[0].rules, tsRenameMap) : {},
			...recommended ? ESLintConfig.renameRules(tsPlugin.configs["strict"].rules, tsRenameMap) : {},
			...recommended && typeChecked ? ESLintConfig.renameRules(tsPlugin.configs["recommended-type-checked-only"].rules, tsRenameMap) : {},
			...recommended ? tsCustomRules : {},
			...stylistic.enabled ? {
				...ESLintConfig.renameRules(tsPlugin.configs["stylistic"]?.rules, tsRenameMap),
				...typeChecked ? ESLintConfig.renameRules(tsPlugin.configs["stylistic-type-checked-only"].rules, tsRenameMap) : {},
				"ts/array-type": ["error", { default: "generic" }],
				"ts/consistent-type-assertions": ["error", {
					assertionStyle: "as",
					objectLiteralTypeAssertions: "allow"
				}],
				"ts/naming-convention": [
					"error",
					{
						format: [
							"PascalCase",
							"camelCase",
							"UPPER_CASE"
						],
						leadingUnderscore: "allow",
						selector: "variable",
						trailingUnderscore: "allow"
					},
					{
						format: ["PascalCase"],
						selector: "typeLike"
					}
				],
				"ts/no-empty-function": tsCustomRules["ts/no-empty-function"]
			} : {},
			...rules
		}
	}];
}
// src/config/unicorn.ts
const defaultFiles$1 = [sourceGlob];
async function unicorn(options = {}) {
	const [unicornPlugin] = await Promise.all([interopDefault(import("eslint-plugin-unicorn"))]);
	const { files, namespace, recommended, rules = {}, stylistic } = defaultPluginOptions(options);
	return [
		{
			name: `${namespace}/unicorn/setup`,
			plugins: { unicorn: unicornPlugin }
		},
		{
			files: withDefaultFiles(files, defaultFiles$1),
			name: `${namespace}/unicorn/rules`,
			rules: {
				...recommended && unicornPlugin.configs.unopinionated.rules,
				"unicorn/new-for-builtins": "off",
				"unicorn/no-array-method-this-argument": "off",
				"unicorn/no-console-spaces": "off",
				"unicorn/no-object-as-default-parameter": "off",
				"unicorn/no-process-exit": "off",
				"unicorn/no-top-level-side-effects": "off",
				"unicorn/no-unreadable-array-destructuring": "off",
				"unicorn/no-useless-undefined": "off",
				"unicorn/prefer-add-event-listener": "off",
				"unicorn/prefer-default-parameters": "off",
				"unicorn/prefer-set-has": "off",
				"unicorn/throw-new-error": "off",
				...stylistic.enabled ? {} : {},
				...rules
			}
		},
		{
			files: ["**/*.config.cjs", "**/*.config.js"],
			name: `${namespace}/unicorn/overrides`,
			rules: { "unicorn/prefer-module": "off" }
		}
	];
}
// src/config/unused-imports.ts
async function unusedImports(options = {}) {
	const [unusedImportPlugin] = await Promise.all([interopDefault(import("eslint-plugin-unused-imports"))]);
	const { files = [sourceGlob], namespace, recommended, rules = {} } = defaultPluginOptions(options);
	return [{
		name: `${namespace}/unused-imports/setup`,
		plugins: { "unused-imports": unusedImportPlugin }
	}, {
		files,
		name: `${namespace}/unused-imports/rules`,
		rules: {
			...recommended ? {
				"no-unused-vars": "off",
				"ts/no-unused-vars": "off",
				"unused-imports/no-unused-imports": "error",
				"unused-imports/no-unused-vars": ["error", {
					args: "after-used",
					argsIgnorePattern: "^_",
					vars: "all",
					varsIgnorePattern: "^_"
				}]
			} : {},
			...rules
		}
	}];
}
// src/config/yml.ts
const defaultFiles = [ymlSourceGlob];
async function yml(options = {}) {
	const [ymlPlugin] = await Promise.all([interopDefault(import("eslint-plugin-yml"))]);
	const { files, namespace, recommended, rules = {}, stylistic } = defaultPluginOptions(options);
	const { enabled: stylisticEnabled, indent, quotes } = stylistic;
	const schemaConfig = await withSchema(options.schema);
	return [{
		name: `${namespace}/yml/setup`,
		plugins: {
			yml: ymlPlugin,
			...schemaConfig.plugins
		}
	}, {
		files: withDefaultFiles(files, defaultFiles),
		language: "yml/yaml",
		name: `${namespace}/yml/rules`,
		rules: {
			...recommended ? ymlPlugin.configs.recommended.reduce((acc, config) => ({
				...acc,
				...config.rules
			}), {}) : {},
			...schemaConfig.rules,
			...stylisticEnabled ? {
				"style/spaced-comment": "off",
				"yml/block-mapping-question-indicator-newline": "error",
				"yml/block-sequence-hyphen-indicator-newline": "error",
				"yml/flow-mapping-curly-newline": "error",
				"yml/flow-mapping-curly-spacing": "error",
				"yml/flow-sequence-bracket-newline": "error",
				"yml/flow-sequence-bracket-spacing": "error",
				"yml/indent": ["error", indent === "tab" ? 2 : indent],
				"yml/key-spacing": ["error", {
					afterColon: true,
					beforeColon: false
				}],
				"yml/no-tab-indent": "error",
				"yml/quotes": ["error", {
					avoidEscape: true,
					prefer: quotes === "backtick" ? "single" : quotes
				}],
				"yml/spaced-comment": "error"
			} : {},
			...rules
		}
	}];
}
// src/defineConfig.ts
async function defineConfig(options = {}) {
	const { overrides = [], plugins = {}, rules, todo = [] } = options;
	const stylisticOptions = typeof plugins.stylistic === "boolean" ? { enabled: plugins.stylistic } : {
		enabled: true,
		...plugins.stylistic
	};
	const withDefaultStylistic = (_options) => ({
		stylistic: stylisticOptions,
		..._options
	});
	const toOption = (optionsOrBoolean, defaultEnabled = true) => withDefaultStylistic(typeof optionsOrBoolean === "boolean" ? { enabled: optionsOrBoolean } : optionsOrBoolean === void 0 ? { enabled: defaultEnabled } : {
		enabled: defaultEnabled,
		...optionsOrBoolean
	});
	const includeEnabled = (factory, input) => input.enabled ? [factory(input)] : [];
	return ESLintConfig.concat(...includeEnabled(ignores, toOption(options)), ...includeEnabled(es, toOption(plugins.es)), ...includeEnabled(ts, toOption(plugins.ts)), ...includeEnabled(e18e, toOption(plugins.e18e)), ...includeEnabled(jsx, toOption(plugins.jsx)), ...includeEnabled(unusedImports, toOption(plugins["unused-imports"])), ...includeEnabled(jsdoc, toOption(plugins.jsdoc)), ...includeEnabled(imports, toOption(plugins.import)), ...includeEnabled(perfectionist, toOption(plugins.perfectionist)), ...includeEnabled(node, toOption(plugins.node)), ...includeEnabled(next, toOption(plugins.next, false)), ...includeEnabled(react, toOption(plugins.react)), ...includeEnabled(regexp, toOption(plugins.regexp, false)), ...includeEnabled(unicorn, toOption(plugins.unicorn)), ...includeEnabled(test, toOption(plugins.test)), ...includeEnabled(stylistic, stylisticOptions), ...includeEnabled(jsonc, toOption(plugins.jsonc)), ...includeEnabled(toml, toOption(plugins.toml)), ...includeEnabled(markdown, toOption(plugins.markdown)), ...includeEnabled(yml, toOption(plugins.yml)), ...includeEnabled(githubActions, toOption(plugins["github-actions"])), ...rules ? [{ rules }] : [], ...todo, ...overrides);
}
// src/meta.ts
const meta = Object.freeze({
	buildNumber: 0,
	name: "@w5s/eslint-config",
	version: "7.3.2"
});
export { StylisticConfig, defineConfig, e18e, es, githubActions, ignores, imports, jsdoc, jsonc, jsx, markdown, meta, next, node, perfectionist, react, regexp, restrictedGlobals, restrictedImportPaths, restrictedSyntax, stylistic, test, toml, ts, unicorn, unusedImports, yml };

//# sourceMappingURL=index.js.map