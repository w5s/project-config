---
name: w5s-writing-git-pull-request
description: Write or rewrite a pull request title or description, including when opening a PR. Ground the text in the change, its impact, risks, and available evidence.
license: MIT
compatibility: Works with supplied change information; Git access is useful when inspecting a repository.
metadata:
  author: Julien Polo <julien.polo@gmail.com>
  version: 1.0.0-alpha.8
  repository: https://github.com/w5s/project-config
  package: '@w5s/agent-config'
  category: development
  tags: git, pull requests, review, templates
---

# Writing Pull Requests

Write for a reviewer deciding what changed, who is affected, whether to merge,
and how the change was checked. Use concise, concrete facts and established
project terminology.

## 1. Establish the change

Determine whether the user wants a title, body, or both, and whether the subject
is supplied information, an existing PR, or a proposed branch. Use the supplied
facts and inspect relevant changes and existing PR context when available.

When a branch comparison is needed, use the user-specified or existing PR base;
for a proposed PR without one, use the remote default branch if available.
Compare the merge base to the PR head so all commits are covered. When the
repository is available, read the code the changed lines call or rely on before
describing behavior or failure modes: a limit, guard, or fallback outside the
diff can already settle the question. If the
necessary base or changes cannot be established, explain what is missing and
ask instead of guessing. Supplied facts can be sufficient without a Git base.

Identify committed PR changes separately from staged, unstaged, and untracked
work. Include local-only work only when explicitly requested, and label it as
not yet in the PR. Drafting alone does not authorize fetching or pushing.

## 2. Select the format

Check applicable contribution instructions and title conventions. For a body,
identify the target repository and host from the PR context, user input, or
relevant remote; use the target, not a source fork. Read the matching template
resolution reference: [GitHub](references/github-templates.md) or
[GitLab](references/gitlab-templates.md). For another host, follow its
documented template and inheritance mechanism rather than assuming these paths.

Using read-only tools, resolve in order:

1. Check repository templates.
2. Check inherited templates if none applies, or if host precedence requires it.
3. If none exists, use the skill's [PR template](assets/pull-request.md).
   Also use it when no repository context was supplied.

Use the applicable template and host precedence when known; if multiple templates
apply and the choice is unclear, ask which to use. Keep templates unchanged.
If the target or inherited template cannot be determined or read, explain the
limitation and ask for the template or permission to use the default; an access
or network error does not establish that no template exists.

Follow the user's explicit format or the selected template, preserving required
fields. Place impact, risk, and evidence in the closest appropriate sections;
keep Impact and Risk under Summary when the format permits. When the template
has its own section for context, risk, rollback, or verification, a line under
Summary stays the short version and that section gives the detail, adding to
the line rather than copying it. Ask how to resolve a conflict between required
fields and the requested format. Remove placeholders and inapplicable optional
content.

For a title-only request, follow title conventions and skip body-template
selection and body-only evidence gathering.

## 3. Account for evidence

For a body, use the [body-writing guide](references/body-writing.md) to choose
a change sketch, evidence, and risk assessment. Gather the strongest available
evidence for the change: visual proof for UI changes and observed behavior or
test results for other changes. Seek a before/after comparison when practical;
report unavailable evidence rather than inventing it.

Distinguish supplied results, available checks, and tests actually run from
checks not performed. Run checks or capture screenshots only when appropriate
and authorized. Drafting a PR does not authorize changing branches, publishing
screenshots, or altering the user's work to obtain a comparison.

## 4. Draft and deliver

If requested, write a title specific to the primary outcome. For a body, apply
the body-writing guide to the selected format. The template defines the default
layout; the guide explains how to fill it.

Return the requested text in copyable form. Create, update, or publish a PR
only when the user requests that action; report failures without claiming
success.
