# RT-04 · Intervention management · scope

## User and value

As the fleet operator, I need to verify the following outcome before moving on.

> Approve pause and verify reviewer identity and proposal timestamp before dispatch.

**FR-F044-01** — Propose a simulated pause, allow rejection, require separate return decision and expire outdated proposals.

**BR-F044-01** — Rejected or expired pause creates no authorization. Edge stop remains an independent event.

## Walkthrough

1. Review the same pause at one millisecond before expiry and exactly at expiry in separate sessions. Reject another proposal with a reason.
2. Only the first can produce a valid authorization. The others preserve decision and time with no dispatch token. Local protective action remains independent.
3. Advance the fake clock from one millisecond before expiration to equality between dialog open and confirm. Confirm no valid authorization survives.

Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Check reviewer permission, proposal revision and authoritative clock. Record rejection or a single scoped approval. Proposal acceptance itself does not send a command. Persist proposal lifecycle and immutable reviewer receipt. Enforce one final decision per proposal revision with an idempotent retry key. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../RT-04-intervention-management.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
