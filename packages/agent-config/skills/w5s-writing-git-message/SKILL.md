---
name: w5s-writing-git-message
description: Use when writing, suggesting, or preparing a Git commit message, or creating a Git commit template. Follow the configured template or repository's .gitmessage, and establish a format with the user when it is missing.
license: MIT
compatibility: Requires a Git repository and shell access.
metadata:
  author: Julien Polo <julien.polo@gmail.com>
  version: 1.0.0-alpha.4
  repository: https://github.com/w5s/project-config
  package: '@w5s/agent-config'
  category: development
  tags: git, commits, templates
---

# Writing Git Messages

Use Git's configured commit template as the commit-message guide, falling back
to the root `.gitmessage`. The guide is also a Git editor template, so its
guidance and format marker must be comments, not text accidentally included in
a commit.

## Find the template and format

1. Find the working tree root with `git rev-parse --show-toplevel`. From that
   root, query `git config --path --get commit.template`, respecting Git's
   effective configuration and path expansion. An unset key is not an error;
   report other Git configuration errors rather than treating them as absent.
   Resolve a relative configured path from the working tree root. If the
   configured path names an existing file, use it, even when `.gitmessage`
   also exists. Otherwise use the root `.gitmessage`; if the configured file
   is missing, tell the user Git still points to it and may fail to open the
   editor template. An empty configured value, an existing non-file, or a file
   that cannot be read requires clarification, not a silent fallback. Do not
   change Git configuration.
2. Read the selected template if it exists, including all its instructions.
   Look for an entire comment line of the form
   `# commit-message-format: <identifier>`, where `#` is the template's Git
   comment character. The identifiers are `conventional-commit`, `gitmoji`,
   and `custom`. This is a convention defined by this skill, not a Git
   standard. `custom` means the file itself specifies the convention.
3. If exactly one recognized marker exists, follow it and the file's contents.
   Do not inspect commit history to detect the format or ask the user to select
   it. If the contents are incomplete or conflicting, ask for clarification
   rather than inventing rules. Unknown, malformed, or conflicting markers
   need user clarification; do not silently replace them or detect from history.
4. If there is no marker, inspect recent commit subjects, for example
   `git log -30 --no-merges --format=%s`. Ignore fixup/squash commits when
   judging the style. Report the evidence and propose a format only if the
   pattern is clear; otherwise offer the supported formats and `custom`.
   Always ask the user to choose or confirm before changing the file. An
   unborn repository or unavailable history is not evidence of a format.

## Establish the template

For a missing selected file, create the root `.gitmessage` from the chosen
asset in `assets/`.
For `custom`, ask for enough guidance to describe the actual convention, then
include that guidance as comments. Adapt the supplied asset to any confirmed
repository-specific rules; do not claim a generic template reflects local
rules without evidence.

For an existing unmarked selected file, retain its content and add only the
confirmed marker, with the user's approval. A configured template may be
outside the repository or shared across repositories: point this out before
asking to change it. If a custom convention is selected, the existing content
is its guide; ask for clarification if it does not describe the convention.
Do not overwrite or discard existing instructions. If the user declines to
select a format or approve the necessary change, stop and explain that a
marker is required; do not repeatedly prompt in the same interaction or invent
consent.

The marker and all new guidance must begin with the effective Git comment
prefix at column one. Check Git's `core.commentChar` / `core.commentString`
settings and Git version; use `#` when unset. If automatic comment-prefix
selection or another configuration makes safe stripping uncertain, explain the
limitation and ask before creating or modifying the template. Do not change
Git configuration. With the usual editor-based `strip` cleanup, comment lines
are removed; `commit.cleanup=verbatim` or `whitespace`, or passing the template
directly with `-F`, can retain them. Warn about such modes rather than claiming
the template is universally stripped. `git commit -m` bypasses the template.

## Find validator rules

Before drafting the message, check whether the repository configures a
commit-message validator, such as commitlint, gitlint, or Commitizen, through
its configuration or hooks. A hook can explicitly enable a validator's
defaults; respect any conditions that disable or skip it. If no validator is
configured, skip this check.

Use the installed validator's documentation and CLI to resolve its effective
rules before drafting, matching the hook's options and working directory when
identifiable. For commitlint, `--print-config` can show resolved rules, but an
empty result alone does not establish that configuration is absent. If the
validator and template requirements conflict, ask the user how to resolve
them. If rules cannot be resolved, report the limitation rather than assuming
the message satisfies them. Do not install tools automatically.

## Write the message

Base the message on the changes actually being described: inspect the staged
diff for a requested commit, or the relevant changes for a message suggestion.
For `conventional-commit`, consult [the conventional type reference](references/conventional-commit.md);
for `gitmoji`, consult [the gitmoji reference](references/gitmoji.md). For
`custom`, use the template's own guidance. These references supplement the
template; its repository-specific rules take precedence. If the template
conflicts with a reference, follow the template, unless the template itself is
incomplete or conflicting and requires clarification as described above.
Use the selected format, the template's more specific rules, and the resolved
validator rules to make the first draft compliant, including body,
breaking-change, and trailer requirements. A template's examples are guidance,
not literal message content. Do not include the pragma or template comments in
the generated message.

Return the proposed message, or create a commit only if the user requested one
and authorized the relevant changes. Do not stage unrelated changes or change
Git's commit-template configuration. Respect applicable instructions for
trailers. Let Git run its normal hooks rather than manually running a separate
validation preflight. If a hook fails, report the error and address it without
bypassing the hook. A message suggestion has not been checked by the hook.
