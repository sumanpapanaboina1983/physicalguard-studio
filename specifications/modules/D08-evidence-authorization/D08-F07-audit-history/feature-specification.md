# D08-F07 · Audit history · scope

## User and value

As the release reviewer, I need to verify the following outcome before moving on.

> An upgrade, validation and reviewer action can be reconstructed in order after reload.

**FR-F069-01** — Append ordered scoped events alongside state changes, provide filtered cursor reads and links to original revisions. Redact sensitive details.

**BR-F069-01** — Rolled-back operation has no success event. Retry or replay cannot duplicate a decision.

## Walkthrough

1. Commit a candidate, roll back a review and retry its successful replacement twice. Reload via a two-row audit cursor.
2. Chronological records reconstruct the committed changes once. No success for rollback. Page union equals the scoped full history without gaps.
3. Force an audit write failure, retry after rollback, then page the journal while a second commit occurs. Check no missing or duplicated original records.

Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Allocate a workspace-local sequence under a transaction lock. Rollback leaves no success event. Treat a repeated committed request as the same event and keep denied attempts in a separate diagnostic stream. Use unique workspace plus sequence and operation keys. Disallow updates to committed facts and avoid recording raw prompts or authorization tokens. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D08-F07-audit-history.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
