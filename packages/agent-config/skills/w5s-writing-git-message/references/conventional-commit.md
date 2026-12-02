# Conventional commit types

Select the type that best describes the primary change, not the files touched.
The [Conventional Commits specification](https://www.conventionalcommits.org/en/v1.0.0/)
defines `feat` and `fix` and permits other types; it does not prescribe a
complete type list. The following common types are guidance, not a mandatory
allowlist. Use the repository's permitted types and definitions when supplied.

| Type | Choose for | Example |
| --- | --- | --- |
| `feat` | New user-facing capability | `feat: add CSV export` |
| `fix` | Correction of incorrect behavior | `fix: handle empty input` |
| `perf` | Performance improvement | `perf: cache parsed schemas` |
| `refactor` | Code restructuring without an intended behavior change | `refactor: extract parser` |
| `docs` | Documentation changes | `docs: explain configuration` |
| `test` | Tests or test fixtures | `test: cover expired sessions` |
| `build` | Build system or build dependencies | `build: update bundler` |
| `ci` | Continuous integration configuration or scripts | `ci: test supported runtimes` |
| `style` | Formatting or other non-functional code style changes | `style: format imports` |
| `chore` | Maintenance not better described by another type | `chore: update editor settings` |
| `revert` | Reverting a previous change | `revert: remove CSV export` |
| `wip` | Explicitly unfinished work, if the repository permits it | `wip: sketch export flow` |

Use the optional scope and breaking-change notation as specified by the
template. A breaking change can use `!` after the type or scope and/or a
`BREAKING CHANGE:` footer. Do not assume the type alone determines whether a
change is breaking.

Repositories may use a different type set or assign different release
implications.
