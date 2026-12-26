# PG-03.4 · Composite capabilities · scope

## User and value

As the machine owner, I need to verify the following outcome before moving on.

> The same primitive list in both configurations can yield CAP-07 only for the observed complete chain.

**FR-F033-01** — Follow same robot, fixture and cargo through approach, manipulation, opening and removal, preserving ordered event IDs.

**BR-F033-01** — Out-of-order, interrupted or cross-robot events cannot be combined into a finding.

## Walkthrough

1. Split the prerequisites for CAP-07 between two robots. Next supply the full ordered sequence on Atlas within one run.
2. No composite finding across identities. Single-run match links every contributing event. Removing a middle event invalidates the derived observation.
3. Hold the primitive list constant while shuffling event order, changing one robot or extending the elapsed interval by one millisecond.

Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Advance the matcher only from observed events, clear partial progress on cancellation and disallow mixing distinct subjects. Retain the matched indices. Store matcher version, run, entity tuple, start and end time and contributing frame IDs. Deduplicate on the full matched sequence. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-03.4-composite-capabilities.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
