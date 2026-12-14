# Change facts

- The base branch did not contain a pull request writing skill.
- The change adds `w5s-writing-git-pull-request/SKILL.md`, a default PR
  template at `assets/pull-request.md`, a writing guide at
  `references/body-writing.md`, and 14 evaluation scenarios in
  `evals/evals.json`.
- The skill helps agent-config consumers write PR titles and descriptions,
  follow repository templates, explain impact and risk, and separate committed
  changes from local-only work.
- The guide covers pseudocode, trees, diagrams, diffs, screenshots, and observed
  before/after results. Generated descriptions depend on available context and
  evidence, and installed copies remain if a future release reverts the skill.
- Fourteen scenarios passed agent-based simulations; screenshot scenarios were
  rerun after refining the guidance, and screenshot embedding was checked
  programmatically. These were not automated CI tests.
- Agent-config metadata tests passed (17 tests). The PR validation workflow
  was still running when the description was written.
