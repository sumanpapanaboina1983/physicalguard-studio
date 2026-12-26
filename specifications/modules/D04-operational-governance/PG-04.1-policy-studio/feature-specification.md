# PG-04.1 · Policy studio · scope

## User and value

As the policy author, I need to verify the following outcome before moving on.

> Draft a controlled-stock rule and compare its preview without modifying the published version.

**FR-F035-01** — Extend tester with a structured draft editor, explicit controls and assumptions, required context and conflict preview.

**BR-F035-01** — Invalid scope or empty action marks the field and prevents publishing.

## Walkthrough

1. Create a draft blocking a controlled item with no action selected. Restore the action and compare with current production policy.
2. Inline error clears when fixed. Preview reports one changed outcome. Published head remains unchanged until explicit version publication.
3. Remove a required action, attempt publication, repair it and preview. Check the active policy revision after every click.

Authorization uses explicit deterministic rules. A preview or observation has no power to bind a control or approve a request. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Validate required fields, supported operations, control existence and rule overlaps. Present field-level diagnostics and the effective scope in plain language. Use a scoped draft revision with author and edit timestamp. Keep publication under D04-F06 and redact sensitive principal metadata. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-04.1-policy-studio.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
