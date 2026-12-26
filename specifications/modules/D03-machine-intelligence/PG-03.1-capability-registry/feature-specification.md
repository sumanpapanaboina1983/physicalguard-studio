# PG-03.1 · Capability registry · scope

## User and value

As the machine owner, I need to verify the following outcome before moving on.

> CAP-05 remains declared only and untested while CAP-07 permission stays denied.

**FR-F030-01** — Persist action bounds, prerequisites, source, individual/composite form, test coverage and permission as separate axes.

**BR-F030-01** — A supplier declaration without run evidence cannot set observed status.

## Walkthrough

1. Import a declaration for CAP-05 and link no trace. Supply a separate explicit prohibition for CAP-07.
2. The first stays untested, the second prohibited. Additional observed capability can change the observed column only.
3. Observe a denied behavior in an isolated lab and refresh the machine panel. Permission must remain denied while the observation becomes visible.

Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Resolve permission for this scope with the current policy. In the matrix other prerequisites are satisfied and mayAct is the permission column only. Persist declarations and observation references independently. Cache the joined view by configuration, policy and scope revisions. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-03.1-capability-registry.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
