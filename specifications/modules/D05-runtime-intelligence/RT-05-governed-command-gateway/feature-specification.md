# RT-05 · Governed command gateway · scope

## User and value

As the fleet operator, I need to verify the following outcome before moving on.

> One approved simulated pause produces one send and a matching acknowledgment.

**FR-F045-01** — Resolve active review, check current policy, bind an idempotency key, forward at most once to virtual adapter and correlate acknowledgment.

**BR-F045-01** — Dropped acknowledgment shows unconfirmed status, never retries blindly or claims completion.

## Walkthrough

1. Stub one successful simulated send, lose the acknowledgment and repeat the identical command ID. Later deliver the matching acknowledgment twice.
2. One outbound send. State remains unconfirmed until acknowledgment. Confirmation of physical effect still requires a separate observed event.
3. Interrupt the acknowledgment after the simulated receiver commits. Retry the same request and confirm the receiver sees one command only.

Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Invoke only the PG-23.2 simulated boundary with an idempotent command key. Correlate replies to robot and command. Treat duplicates in this projection as no new send. Persist ordered requested, sent, acknowledged and observed records. Preserve late replies for reconciliation with no automatic re-dispatch. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../RT-05-governed-command-gateway.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
