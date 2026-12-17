# Writing the PR body

Use this guide with the selected template. Its examples illustrate presentation;
they are not evidence about the user's change.

## Summary: show the change

Start with the problem and the meaningful behavior or design change. Describe
the problem as anyone affected would meet it; the customer, environment, or job
where it was first observed belongs in Impact or the context. For a
nontrivial change, choose the smallest sketch that reveals what changed:

| What the reviewer needs to understand  | Useful sketch                           |
| -------------------------------------- | --------------------------------------- |
| Conditions, ordering, or an algorithm  | Pseudocode or a small before/after diff |
| Calls or processing stages             | Call or processing tree                 |
| UI composition and ownership           | Component tree                          |
| Responsibilities across files          | Shallow file tree                       |
| Messages or data across boundaries     | Mermaid sequence or flow diagram        |
| A small, mostly new interface or shape | Focused code block                      |

Place the sketch next to the sentence it explains. Include only the branches,
states, boundaries, or surrounding context needed to understand the change.
Use a diff when the distinction between old and new is the point; use a complete
small sketch when omitted context would hide the order or ownership. Use prose
alone for a simple change that a diagram would not clarify. Sketches represent
the inspected change, not imagined implementation details.

### Logic example

For an upload that rejects oversized files before processing, a pseudocode diff
can make the new guard and its position visible:

```diff
 receive upload
+  if size exceeds limit: reject
   process file
   return result
```

### Processing example

For an invoice export with a newly added audit step, a call tree can show
ordering without listing every helper:

```text
export invoices
  validate filters
  generate CSV
  record export event  [new]
```

### UI example

For a profile page that gains an avatar editor, show the relevant ownership:

```text
ProfilePage
  ProfileDetails
  AvatarEditor  [new]
```

### File ownership example

For a report feature split into separate responsibilities:

```text
reports/
  parse.ts     input validation
  generate.ts  report generation
  publish.ts   delivery to consumers
```

### Interaction example

For a client that delegates report generation to a worker, show the boundary:

```mermaid
sequenceDiagram
    participant Client
    participant Worker
    Client->>Worker: request report
    Worker-->>Client: report ready
```

### Interface example

For a new small interface, show its complete shape when that is clearer than a
diff:

```ts
interface ExportOptions {
  format: 'csv' | 'json';
  includeArchived: boolean;
}
```

## Impact

Identify the users, consumers, systems, or workflows affected and the
observable change for them. Preserve conditions that limit the scope, such as
which records or requests qualify. Include supported compatibility,
configuration, migration, or rollout requirements. Distinguish assumptions
from observed impact and identify an unknown audience or impact.

## Risk

Explain the plausible failure mode and who or what it could affect, including
external consumers, persisted data, and deployment sequencing when relevant.
Describe mitigation and reversibility: what a revert restores, what needs
separate recovery, and what is unknown. A code revert does not necessarily undo
data migrations or external side effects. Keep the assessment concrete rather
than assigning an unsupported safety rating.

## Evidence

Choose evidence that a reviewer can use to check the claim:

1. **Visual change:** Prefer actual before/after screenshots or recordings of
   the same view and relevant state. Embed each available screenshot in
   Markdown with before/after labels and useful alt text, even when only one
   side is available; use accessible links when embedding is unsupported.
   Identify the viewport or state when it affects the comparison.
2. **Behavior change:** Prefer the same representative input or test before and
   after. Show the observed result on each side, the command or test name, and
   the outcome. Include a short output excerpt if it demonstrates the behavior.
3. **Other changes:** Give the relevant checks actually run and their outcomes,
   or a reproducible manual verification with its observed result.

Gather evidence only from supplied artifacts, available checks, or actions
actually performed. Capture screenshots or run checks when appropriate and
authorized; do not install tools, switch branches, publish artifacts, or
expose sensitive data just to produce evidence. If only one side is available,
show it and say the other side was not captured. State failed, skipped, or
unrun checks and material limitations. A changed test, pseudocode, diagram, or
diff is an explanation, not proof that a test passed.

For example, when both actual screenshots are available, embed them with
descriptive labels. These addresses are placeholders, not evidence:

```markdown
- Before: ![Profile page before the layout change](before-screenshot-url)
- After: ![Profile page after the layout change](after-screenshot-url)
```

For a behavioral change, if both results were actually observed, the evidence
could instead say:

```markdown
- Before: `test-export --empty` failed because the generated file was missing.
- After: `test-export --empty` passed and produced an empty CSV header.
```

If a result, screenshot, link, or command was not observed, do not invent it or
copy this example into the PR. Prefer a precise unknown over a success-shaped
placeholder.
