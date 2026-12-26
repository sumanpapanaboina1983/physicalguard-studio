# PG-06.1 · Change impact analysis · scope

## User and value

As the assurance engineer, I need to verify the following outcome before moving on.

> Controller change reaches AS-04 and RT-2 while an independent camera check remains unchanged.

**FR-F052-01** — Seed traversal with changed components and observed outcomes, follow scoped reverse dependencies and retain minimal reason paths.

**BR-F052-01** — Unknown edge condition propagates uncertainty and requests broad coverage.

## Walkthrough

1. Create two paths from the controller to RT-2 plus an unrelated camera node. Mark one edge predicate unknown.
2. Deduplicate RT-2 while keeping both explanations. Broaden checks for the unknown path. Retain independent camera evidence only where applicability is proven.
3. Construct a diamond with two paths to RT-2, then remove one edge and compare reverse traversal to the manually enumerated target set.

Unknown dependencies trigger broader testing or hold. Preserve original claims, explanations and historical evidence. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Use visited keys including node revision and scope. Retain predecessor edges for explanations even when a target is already visited. Unknown predicates propagate potential impact and require broader verification. Index by source digest, target digest, graph and rule revision. Cap displayed path expansion, never silently truncate required dependencies. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-06.1-change-impact-analysis.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
