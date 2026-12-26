# ObservationInterceptor · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Check sandbox capability at the trusted run boundary. Reject observe mode on every non-isolated target, even if the client sets a simulator flag. |
| Core behavior | Evaluate the proposal and record the would-be verdict before allowing an isolated virtual effect. Enforce requests delegate to PG-23.2. No immediate evidence credit is granted. |
| Result and integration | Capture actual outcome and policy conflict separately. Discovery may challenge an assumption but cannot substitute for a required enforced test. |
| Persistence or local state | Freeze sandbox and mode at run creation. Record proposal, counterfactual verdict and observed outcome under distinct IDs. Never expose an external transport. |

Use these boundaries within `packages/policy/src/ObservationInterceptor.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-04.2](../../../modules/D04-operational-governance/PG-04.2-policy-engine/README.md), [PG-24](../../../modules/D02-simulation/PG-24-simulation-trace-replay/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-23.2](../../../modules/D04-operational-governance/PG-23.2-enforcement-mode/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**sandbox verified → proposal evaluated → observation recorded**

On `ISOLATION_REQUIRED` stop at the last reliable state. Reject before actuator invocation. Offer a separate isolated run with an explicit discovery label. Do not infer a later transition from a button click.

## Security and lifecycle

Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions. Authorization uses explicit deterministic rules. A preview or observation has no power to bind a control or approve a request.

Reject before actuator invocation. Offer a separate isolated run with an explicit discovery label.
