# D04-F06 · Policy versioning · scope

## User and value

As the policy author, I need to verify the following outcome before moving on.

> Only a confirmed revision affects active decisions and history still shows previous rules.

**FR-F040-01** — Validate schema and conflicts, preview impacted decisions, append version, advance scoped head and publish invalidation event atomically.

**BR-F040-01** — Concurrent publish against the same head succeeds once and returns one conflict.

## Walkthrough

1. Publish two drafts based on policy head 12 in parallel. Restore the older version through a new draft.
2. One publish wins and one conflicts. Restoration appends a new revision, preserves history and forces dependent assessments to recheck.
3. Run two publishers against the same base revision. Require exactly one success and verify new assessments use the winning digest.

Authorization uses explicit deterministic rules. A preview or observation has no power to bind a control or approve a request. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Compare expected revision and create the new immutable rule bundle, head movement and audit event in one transaction. Invalidate cached assessments after commit. Unique version per workspace and scope. Store prior pointer, content digest and publish actor. Never rewrite historical rule IDs. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D04-F06-policy-versioning.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
