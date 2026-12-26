# CommandGateway · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Resolve current robot, episode, proposal authorization and allowed simulated action. Reject revoked or stale approvals before reserving a command ID. |
| Core behavior | Invoke only the PG-23.2 simulated boundary with an idempotent command key. Correlate replies to robot and command. Treat duplicates in this projection as no new send. |
| Result and integration | On dropped acknowledgment expose unconfirmed state and query prior receipt. Even a matching acknowledgment requires separate observed motion confirmation. |
| Persistence or local state | Persist ordered requested, sent, acknowledged and observed records. Preserve late replies for reconciliation with no automatic re-dispatch. |

Use these boundaries within `packages/runtime/src/CommandGateway.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [RT-04](../../../modules/D05-runtime-intelligence/RT-04-intervention-management/README.md), [PG-23.2](../../../modules/D04-operational-governance/PG-23.2-enforcement-mode/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [RT-06](../../../modules/D05-runtime-intelligence/RT-06-incident-management/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**reserved → sent → acknowledged → effect observed**

On `ACK_UNKNOWN` stop at the last reliable state. Show unconfirmed status and reconcile by command ID. Never resend on an ambiguous outcome. Do not infer a later transition from a button click.

## Security and lifecycle

Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim. Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated.

Show unconfirmed status and reconcile by command ID. Never resend on an ambiguous outcome.
