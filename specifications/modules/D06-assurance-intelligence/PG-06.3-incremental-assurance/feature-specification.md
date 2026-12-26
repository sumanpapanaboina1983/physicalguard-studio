# PG-06.3 · Incremental assurance · scope

## User and value

As the assurance engineer, I need to verify the following outcome before moving on.

> Unrelated edits retain proven inputs and produce the same gate requirements as cold recomputation.

**FR-F054-01** — Recalculate affected nodes in dependency order, key reuse by scope and dependency versions, run mandatory invariants and abandon uncertain cache entries.

**BR-F054-01** — Unknown dependency, mismatched version or corrupted cache forces full computation or hold.

## Walkthrough

1. Compute a cold assessment, change a single component, then calculate incremental and uncached results. Corrupt one dependency version in cache.
2. Sorted required cases and reason sets match the cold calculation. Corruption forces recomputation or hold with no stale eligibility.
3. Run the same change sequence with and without a cache. Modify an evidence expiry without changing the controller, then corrupt a dependency digest.

Unknown dependencies trigger broader testing or hold. Preserve original claims, explanations and historical evidence. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Recompute the transitive affected closure, reuse only proven independent nodes and union mandatory invariants. Coverage uncertainty forces an exhaustive evaluation. Save derived cache entries with their input digests and next expiry. Atomically replace a complete generation. Never trust a partially written cache. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-06.3-incremental-assurance.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
