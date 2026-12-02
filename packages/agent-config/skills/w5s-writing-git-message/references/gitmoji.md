# Gitmoji selection

Choose a gitmoji for the primary intent of the change, not merely the kind of
file changed. The examples below are a curated guide, not an exhaustive
allowlist. Meanings and exact Unicode forms were checked against `gitmojis`
3.15.0. The [Gitmoji catalog](https://gitmoji.dev/) is the source for other entries.
Follow the repository's own allowed set, emoji representation, scope, and
subject rules when specified.

| Gitmoji | Choose for | Example |
| --- | --- | --- |
| ✨ | New functionality | `✨ Add CSV export` |
| 🐛 | Bug fix | `🐛 Handle empty input` |
| 🚑️ | Urgent production fix | `🚑️ Restore login` |
| ⚡️ | Performance improvement | `⚡️ Cache parsed schemas` |
| ♻️ | Code refactoring | `♻️ Extract parser` |
| 📝 | Documentation | `📝 Explain configuration` |
| ✅ | Tests | `✅ Cover expired sessions` |
| 👷 | CI build setup | `👷 Test supported runtimes` |
| 💚 | Repairing a failing CI build | `💚 Fix CI build` |
| 🔧 | Configuration files | `🔧 Update editor settings` |
| 🔨 | Development scripts | `🔨 Update release script` |
| ⬆️ | Dependency upgrade | `⬆️ Upgrade parser dependency` |
| ⬇️ | Dependency downgrade | `⬇️ Downgrade parser dependency` |
| ➕ | Adding a dependency | `➕ Add CSV parser` |
| ➖ | Removing a dependency | `➖ Remove unused parser` |
| 🎨 | Code structure or formatting | `🎨 Format imports` |
| 💄 | UI or visual styling | `💄 Update button styles` |
| 🔒️ | Security or privacy fix | `🔒️ Restrict token access` |
| 🚚 | Moving or renaming resources | `🚚 Move parser module` |
| 🔥 | Removing code or files | `🔥 Remove legacy exporter` |
| ⏪️ | Reverting a change | `⏪️ Revert CSV export` |
| 💥 | Breaking change | `💥 Remove legacy export API` |
| 🚧 | Explicitly unfinished work, if allowed | `🚧 Sketch export flow` |

These are not a one-to-one translation of conventional types. Changelog and
release tools may interpret gitmoji differently; consult the target project's
configuration when those effects matter.
