# RT-07 · Assurance feedback · scope

## User and value

As the fleet operator, I need to verify the following outcome before moving on.

> A matching post-recovery M-001 trace resolves the route check while the finding remains in history.

**FR-F047-01** — Mark affected route evidence under review and link to v1 route check. Only clear on a matching later valid completed pass.

**BR-F047-01** — A previous run, unrelated robot, failed test or aborted replay cannot close it.

## Walkthrough

1. Attach an M-001 pass from before the incident, a newer pass from another robot, then a fresh matching pass.
2. Only the last resolves the follow-up. Timeline retains the adverse finding and references the verifying run, with no retroactive deletion.
3. Submit valid evidence for another robot and a pre-incident pass. Neither can resolve this task. Confirm an independently rerun assessment after a valid follow-up.

Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Check provenance, route version, machine, operating context and complete assertion result. Match a pass only when all dependencies remain valid. Link affected claim, incident receipt and validating evidence. Enforce one resolution per task version and retain any subsequent invalidations. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../RT-07-assurance-feedback.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
