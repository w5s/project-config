<!-- AUTO-GENERATED-CONTENT:START (PKG_JSON:template=# W5S Managed Script _(${name})_) -->
# W5S Managed Script _(@w5s/managed-script)_
<!-- AUTO-GENERATED-CONTENT:END -->

[![NPM Version][package-version-svg]][package-url]
[![License][license-image]][license-url]

<!-- AUTO-GENERATED-CONTENT:START (PKG_JSON:template=> ${description}&unknownTxt= ) -->
> CLI tool to manage project scripts. Standardize, remove duplication.
<!-- AUTO-GENERATED-CONTENT:END -->

## Installation

<!-- AUTO-GENERATED-CONTENT:START (PKG_JSON:template=```console\nnpm install --save-dev ${name}\n```) -->
```console
npm install --save-dev @w5s/managed-script
```
<!-- AUTO-GENERATED-CONTENT:END -->

## Usage

### Simple example

#### 1. Setup a global configuration

```jsonc
// package.json
{
  "managed-script": {
    "scripts": {
      "my-script": "echo 'Hello world!'"
    }
  }
}
```

#### 2. Forward execution to managed-script

When you want to use the managed-script configuration simply execute the cli to forward to the configured command.
`managed-script`

```jsonc
// package.json, **/packages.json, etc.
{
  "scripts": {
    "my-script": "managed-script" // > 'Hello world'
  }
}
```

For an entry containing exactly `managed-script`, the package script's name selects the configured script. All arguments are forwarded unchanged, including flags that are normally managed-script options:

```console
npm run my-script -- "hello world" --help
pnpm run my-script "hello world" --help
```

In direct usage, the first positional argument selects the script and managed-script options are parsed normally. Use `--` to forward flags that might otherwise be interpreted by managed-script:

```console
managed-script --dry-run my-script
managed-script my-script -- --help
```

An explicit package script such as `"my-script": "managed-script my-script --"` also forwards subsequent arguments. Shorthand is identified using the package manager's lifecycle metadata and the script declaration, not merely by the presence of `npm_lifecycle_event`.

### Direct runner

A string script is a shell command (shorthand for `{ "run": "..." }`, like a lefthook `run`). To run a program directly, set `runner` and `args`, the same idea as a lefthook script runner. Arguments passed on the CLI are appended after `args`.

```jsonc
// package.json
{
  "managed-script": {
    "scripts": {
      "lint": {
        "runner": "node",
        "args": ["./scripts/lint.js"]
      }
    }
  }
}
```

`managed-script lint --fix` runs `node ./scripts/lint.js --fix`.

Keep a shell command string when the script uses pipes, `&&`, or other shell syntax. A program name that contains spaces is still one `runner`; put the remaining words in `args`, for example `{ "runner": "go", "args": ["run", "main.go"] }`.

### Programmatic API

Use `ManagedScript.runAll` to run matching managed and package scripts. Scripts run in parallel by default; set `parallel` to `false` for sequential execution. The optional Node.js `stdio` setting controls child process output and warnings.
When `stdio` is `pipe`, output is captured by zx but is not returned by `runAll`.

```ts
import { ManagedScript } from '@w5s/managed-script';
import { $ } from '@w5s/managed-script/zx';

await ManagedScript.runAll($)('build', '/', { parallel: false, stdio: 'inherit' });
```

### Global shared configuration (npm)

```jsonc
// package.json
{
  "managed-script": {
    "extends": ["@acme/managed-script-config"], // Extend one or more configuration installed as node package
    "scripts": {
      "my-script": "echo 'Hello world!'" // Configuration can still be overridden
    }
  }
}
```

## Miscellaneous

### Overriding a managed script

Define a script named like the managed one with a trailing `!` in the local `package.json` to replace its implementation:

```jsonc
{
  "scripts": {
    "build": "managed-script",
    "build!": "tsc -p tsconfig.custom.json" // used instead of the managed "build"
  }
}
```

The override is executed with `npm run "build!"` (arguments are forwarded after `--`), so it behaves like any native npm script.

### Working directory and config origins

Use `--cwd` to choose the directory used to resolve configuration and run the selected script. The equivalent environment variable is `MANAGED_SCRIPT_CWD`; the CLI option takes precedence over the environment variable, which takes precedence over the current process directory.

Configuration is searched from that directory upward and the nearest directory that yields a non-empty configuration (`managed-script.config.*`, `.managed-scriptrc` or a `managed-script` field in `package.json`) is used. Scripts still run in the selected working directory.

### Dry run

Use `--dry-run,-n` in a direct invocation to print the resolved command instead of executing it. It is forwarded to the configured command in package-script shorthand.

### Logging

In direct invocations, use `--loglevel <level>` to control status messages, with `silent`, `error`, `warn`, `info` (default) and `debug` levels. `--silent,-s` and `--verbose,-v` are shortcuts for `--loglevel silent` and `--loglevel debug`; `--silent` takes precedence if both are passed. Status messages are written to stderr, keeping stdout free for `--dry-run` output.

The equivalent environment variable is `MANAGED_SCRIPT_LOGLEVEL`; the CLI option takes precedence over the environment variable. This is a CLI-only flag; it is not part of the configuration.

Scripts receive these environment variables:

- `MANAGED_SCRIPT_NAME`: the resolved script name.
- `MANAGED_SCRIPT_CWD`: the invocation directory used to resolve configuration and spawn the script.
- `MANAGED_SCRIPT_CONFIG_FILE`: the root configuration file, when one was found.
- `MANAGED_SCRIPT_CONFIG_DIR`: the directory of the configuration layer that declared the selected script.
- `MANAGED_SCRIPT_LOGLEVEL`: the resolved log level, so the invoked script can match its own verbosity.

The spawn directory always remains `MANAGED_SCRIPT_CWD`. This lets a shared configuration package ship scripts and locate files beside its config without changing the project's execution context.

### Writing scripts with zx

Scripts launched by managed-script can import a `$` preset that applies those environment variables as zx defaults (`cwd`, `env`, `verbose` / `quiet`, inherited stdio, and command logging):

```ts
import { $ } from '@w5s/managed-script/zx';

await $`pnpm test`;
```

Use `create$()` when you need an explicit context (tests, nested runners) instead of the process environment.



## License
<!-- AUTO-GENERATED-CONTENT:START (PKG_JSON:template=[${license}][license-url] © ${author}) -->
[MIT][license-url] © Julien Polo <julien.polo@gmail.com>
<!-- AUTO-GENERATED-CONTENT:END -->

<!-- VARIABLES -->

<!-- AUTO-GENERATED-CONTENT:START (PKG_JSON:template=[package-version-svg]: https://img.shields.io/npm/v/${name}.svg?style=flat-square) -->
[package-version-svg]: https://img.shields.io/npm/v/@w5s/managed-script.svg?style=flat-square
<!-- AUTO-GENERATED-CONTENT:END -->
<!-- AUTO-GENERATED-CONTENT:START (PKG_JSON:template=[package-url]: https://www.npmjs.com/package/${name}) -->
[package-url]: https://www.npmjs.com/package/@w5s/managed-script
<!-- AUTO-GENERATED-CONTENT:END -->
<!-- AUTO-GENERATED-CONTENT:START (PKG_JSON:template=[license-image]: https://img.shields.io/badge/license-${license}-green.svg?style=flat-square) -->
[license-image]: https://img.shields.io/badge/license-MIT-green.svg?style=flat-square
<!-- AUTO-GENERATED-CONTENT:END -->
[license-url]: ../../LICENSE
