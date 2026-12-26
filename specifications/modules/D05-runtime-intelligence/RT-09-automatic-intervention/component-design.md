# SimulatedPauseRule · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Start disarmed. Require sandbox context, explicit operator enablement, unexpired scoped pre-approval and a matching deterministic trigger with fresh observations. |
| Core behavior | Allow only a virtual pause. Deduplicate per episode, invoke the governed gateway and record the exact policy revision. The AI has no arming capability. |
| Result and integration | Disarm on timeout, reset or policy change. No automatic resume, route change or hardware command. Recovery stays subject to fresh review. |
| Persistence or local state | Record arming receipt, trigger key and gateway result. Keep arm state local to the simulated workspace and clear on generation change. |

Use these boundaries within `packages/runtime/src/SimulatedPauseRule.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [RT-07](../../../modules/D05-runtime-intelligence/RT-07-assurance-feedback/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — None. Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**disarmed → armed → triggered → disarmed**

On `AUTO_SCOPE_EXPIRED` stop at the last reliable state. Disarm immediately, preserve the pending incident and require authorized operator review. Do not infer a later transition from a button click.

## Security and lifecycle

Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim. Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated.

Disarm immediately, preserve the pending incident and require authorized operator review.
