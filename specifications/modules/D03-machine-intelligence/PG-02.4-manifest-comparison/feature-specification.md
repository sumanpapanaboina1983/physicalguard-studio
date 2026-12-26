# PG-02.4 · Manifest comparison · scope

## User and value

As the machine owner, I need to verify the following outcome before moving on.

> Reordering equivalent components produces no changes. Controller upgrade isolates manipulation controller.

**FR-F029-01** — Match stable component IDs and scope fields, distinguish missing data from removals, highlight changed parts in the existing model.

**BR-F029-01** — Absent metadata is flagged unknown instead of certifying unchanged.

## Walkthrough

1. Reverse the component list and change only manipulation controller 3.8.1 to 4.2.0. In a second copy remove its version.
2. One version change in the first diff. Missing metadata is unknown in the second. Verify no spurious added or removed components.
3. Reorder all components, then change only the manipulation controller and remove a distinct dependency. Compare buckets with a hand-labeled union.

Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Compare normalized versions, bounds and dependency references. Explain changed paths and avoid treating list reordering as a change. Store optional immutable comparison keyed by both manifest digests and diff algorithm version. Never patch source manifests while comparing. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-02.4-manifest-comparison.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
