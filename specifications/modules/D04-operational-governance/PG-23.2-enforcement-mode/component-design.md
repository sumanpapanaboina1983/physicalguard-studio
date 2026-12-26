# EnforcementBoundary · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Load a proposal with expected control and policy heads. Resolve authorization at the virtual actuator boundary, independent of any earlier UI decision. |
| Core behavior | Recheck context revision and consume the unique proposal key atomically. Dispatch once only on current allow. Preserve denial reasons with zero movement. |
| Result and integration | On uncertain transport outcome retain a pending receipt for reconciliation. Never blindly resend. Validate command outcome from observations in a later step. |
| Persistence or local state | Use a scoped outbox with a unique proposal key and compare-and-set consumption. The simulated receiver must also deduplicate IDs. |

Use these boundaries within `packages/policy/src/EnforcementBoundary.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-23.1](../../../modules/D04-operational-governance/PG-23.1-observe-only-mode/README.md), [D04-F06](../../../modules/D04-operational-governance/D04-F06-policy-versioning/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-19](../../../modules/D02-simulation/PG-19-experiment-playground/README.md), [RT-05](../../../modules/D05-runtime-intelligence/RT-05-governed-command-gateway/README.md), [PG-10.1](../../../modules/D08-evidence-authorization/PG-10.1-release-gate/README.md), [PG-27](../../../modules/D09-ai-intelligence/PG-27-ai-mission-planner/README.md), [PG-28](../../../modules/D09-ai-intelligence/PG-28-learned-controller/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**intercepted → checked → denied or reserved → reconciled**

On `CONTROL_CHANGED` stop at the last reliable state. Do not issue the old command. Resolve bindings and require a new proposal with a fresh observation. Do not infer a later transition from a button click.

## Security and lifecycle

Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions. Authorization uses explicit deterministic rules. A preview or observation has no power to bind a control or approve a request.

Do not issue the old command. Resolve bindings and require a new proposal with a fresh observation.
