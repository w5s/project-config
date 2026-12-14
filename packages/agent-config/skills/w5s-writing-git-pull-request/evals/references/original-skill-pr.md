## Summary

Add a reusable skill for writing PR descriptions that show the change and support review with concrete evidence.

```text
w5s-writing-git-pull-request/
  SKILL.md                    scope and writing workflow
  assets/pull-request.md      default PR layout
  references/body-writing.md  visual, evidence, and risk guidance
  evals/evals.json            14 evaluation scenarios
```

The guide illustrates when to use pseudocode, trees, diagrams, diffs, screenshots, and observed before/after results.

### Impact

Agent-config consumers can draft PR titles and bodies that respect repository templates, explain impact and risk, and distinguish committed changes from local-only work.

### Risk

Generated descriptions still depend on the context and evidence available to the agent; reviewers must check the result. A future release that reverts the skill would not remove copies already installed by consumers.

## Evidence

- Before: the base branch did not contain this skill. After: the PR adds the workflow, template, writing guide, and evaluation scenarios.
- Fourteen scenarios passed agent-based simulations; screenshot scenarios were rerun after refining the guidance. Screenshot embedding was also checked programmatically. These are not automated CI tests.
- Agent-config metadata tests passed (17 tests). The [PR validation workflow](https://github.com/w5s/project-config/actions/runs/49181024495) is running for the current head.
