# PG-08.4 · Targeted regression · scope

## User and value

As the validation engineer, I need to verify the following outcome before moving on.

> AS-04 change selects RT-2 and ordinary-work RT-1 even if only the restricted case changed.

**FR-F059-01** — Union affected scenarios with mandatory invariants, deduplicate and explain each inclusion and exclusion. Allow exploratory subsets without altering obligations.

**BR-F059-01** — An unmapped dependency cannot shrink the test set or silently grant eligibility.

## Walkthrough

1. Label AS-04 as affected and RT-1 as invariant. Submit a user-selected list containing only RT-2. Add an unmapped dependency.
2. Selector includes both tests with separate reasons. Unknown mapping expands to the full catalog or holds. Compare against independent labels.
3. Allow a user to request only RT-2 under the normal policy. Compare the final included set to the policy invariant list and an exhaustive reference.

Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Full coverage is required for missing mappings. The projection uses a tiny catalog containing RT-1, RT-2 and an independent third check. Both means RT-1 plus RT-2. No mandatory check is a synthetic policy variant only. Bind selection to snapshot, catalog, impact and policy versions. Store exclusions separately for verification against independent labels. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-08.4-targeted-regression.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
