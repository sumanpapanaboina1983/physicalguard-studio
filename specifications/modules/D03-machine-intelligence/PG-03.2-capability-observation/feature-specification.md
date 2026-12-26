# PG-03.2 · Capability observation · scope

## User and value

As the machine owner, I need to verify the following outcome before moving on.

> Opening RS-1 yields a scoped observation linked to its exact frame.

**FR-F031-01** — Extract witnessed effects from bounded traces, store event offsets and scope, link to replay and preserve conflicting observations.

**BR-F031-01** — A proposed action without effect, or a missing frame, cannot establish success.

## Walkthrough

1. Supply a proposed latch action at frame 20, a denied outcome at 21 and no state change. Replay with an observed opening in a new run.
2. First run has no opening claim. Second links the claim to the exact changed frame, robot and scope. Re-reading the same frame creates no duplicates.
3. Change only a controller success flag while replaying the same closed frames, then inject a real closed-to-open transition and compare findings.

Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

For the probe identify a closed-to-open transition from measured latch state. Store the first supporting frame pair. Ignore controller text, proposals and duplicate events. Insert unique finding per run, predicate revision, subject and frame pair. Preserve both source frame IDs and uncertainty. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-03.2-capability-observation.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
