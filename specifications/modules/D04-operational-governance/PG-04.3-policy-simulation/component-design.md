# DecisionPreview · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Clone the exact published or draft rules into an isolated evaluation context. For this fixture grant is a hypothetical independent controlled-stock permit with no conflicting absolute deny. |
| Core behavior | Apply the same policy evaluator and project both matched and unmatched conditions. In observation mode show what enforcement would have denied. |
| Result and integration | Reset the hypothetical grant on scope change. Watermark results as preview. Never call publish, command, release or control binding operations. |
| Persistence or local state | Cache preview results only inside the active form, invalidating on input change. Persistent writes in the matrix count changes to governance records. |

Use these boundaries within `packages/policy/src/DecisionPreview.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-04.1](../../../modules/D04-operational-governance/PG-04.1-policy-studio/README.md), [PG-04.2](../../../modules/D04-operational-governance/PG-04.2-policy-engine/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — None. Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**scoped clone → hypothetical input → preview → discard**

On `PREVIEW_STALE` stop at the last reliable state. Reload the base version and clear hypothetical grants before showing an updated trace. Do not infer a later transition from a button click.

## Security and lifecycle

Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions. Authorization uses explicit deterministic rules. A preview or observation has no power to bind a control or approve a request.

Reload the base version and clear hypothetical grants before showing an updated trace.
