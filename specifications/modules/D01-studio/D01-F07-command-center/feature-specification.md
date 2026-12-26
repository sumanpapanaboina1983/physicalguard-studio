# D01-F07 · Command center · scope

## User and value

As the studio operator, I need to verify the following outcome before moving on.

> A held candidate increases held count while fleet count stays two.

**FR-F016-01** — Aggregate per-machine operational, review, stale and pending counts, use links into evidence and audit for underlying rows.

**BR-F016-01** — Outdated refresh or reset cannot repopulate stale counts.

## Walkthrough

1. Start with two active identities. Fork Atlas twice in disposable scopes and deliver an older summary after the current one.
2. Count identities once per workspace. Cross-check held configurations from the scoped assessment list and suppress stale summary updates.
3. Open a held card during a fork then change filters. Compare the visible total to independently counted IDs at that revision.

A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Apply the same filters to summaries and drill-down queries. Make each card open its contributing rows with return context. Cache summaries by workspace, filter and as-of revision. Invalidate on reset, review, incident transitions and new assessments. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D01-F07-command-center.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
