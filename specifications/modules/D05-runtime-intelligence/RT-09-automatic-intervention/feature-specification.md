# RT-09 · Automatic intervention · scope

## User and value

As the fleet operator, I need to verify the following outcome before moving on.

> A matching enabled synthetic case requests exactly one governed virtual pause.

**FR-F049-01** — Keep disabled by default. In an isolated demo allow only an explicitly preauthorized virtual pause, with expiry and full logging.

**BR-F049-01** — Missing evidence, AI-only advice, expired authorization or return command cannot trigger automation.

## Walkthrough

1. Enable a scoped simulated pause and deliver one authorized trigger twice. Change the requested action to return, then expire the pause policy.
2. At most one virtual pause via RT-05. Return and expired requests have no send. Record separate rejection reasons and disable the rule on reset.
3. Race two matching trigger events then expire authorization before the next episode. Require one simulated pause total and zero external calls.

Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Allow only a virtual pause. Deduplicate per episode, invoke the governed gateway and record the exact policy revision. The AI has no arming capability. Record arming receipt, trigger key and gateway result. Keep arm state local to the simulated workspace and clear on generation change. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../RT-09-automatic-intervention.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
