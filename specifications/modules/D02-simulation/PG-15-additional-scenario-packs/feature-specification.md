# PG-15 · Additional scenario packs · scope

## User and value

As the robotics engineer, I need to verify the following outcome before moving on.

> Selecting the new pack exposes its separate assumptions and coverage.

**FR-F025-01** — Add an inspection-site variant through the same scenario schema and map its tasks to existing primitives.

**BR-F025-01** — Missing asset rights or incompatible schema rejects the pack before activation.

## Walkthrough

1. Use a pack with names colliding with the base scenario, first without rights metadata and then with namespaced IDs and permission records.
2. Reject incomplete pack atomically. Activate the repaired version in its own namespace. Remove it and compare base registry digests.
3. Activate a pack under a namespace, start a pinned experiment, disable the pack and verify base fixtures and old run replay remain available.

Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Stage a namespaced scenario index, capability assumptions and expected observations. Verify references and avoid ID collisions with the base catalog. Keep versioned assets and license receipts separate from enabled-pack state. Roll activation back to the prior pointer on failed smoke checks. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-15-additional-scenario-packs.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
