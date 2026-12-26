# RT-06 · Incident management · scope

## User and value

As the fleet operator, I need to verify the following outcome before moving on.

> Recovery closes the operational episode with a pending verification task.

**FR-F046-01** — Retain detection, advice, decision, response, recovery and operational closure, link selected event to replay and create a route check.

**BR-F046-01** — A second mission or a replay cannot dismiss the original task.

## Walkthrough

1. Open two incidents on separate missions. Recover the first and replay its recovery event in the second viewer.
2. Close only the first operational episode. Exactly one route-verification task remains for it. Second episode retains its original status.
3. Open a separate episode on a second machine and replay the first recovery twice. Check task count and preserved independent episode state.

Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Append ordered event and update stage under an expected revision. In this example acknowledged pause changes workflow stage only. Distinguish measured stationarity in the timeline. Persist incident projection and unique verification task per incident and requirement. Keep original records when later missions run. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../RT-06-incident-management.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
