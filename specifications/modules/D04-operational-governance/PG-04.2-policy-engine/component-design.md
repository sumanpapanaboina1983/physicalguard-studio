# PolicyEvaluator · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Resolve exact policy version and normalize the actor, action, controlled asset and site. Require complete evaluation context before checking matching predicates. |
| Core behavior | Evaluate rule matches without dependence on declaration order. In a known scope an explicit deny wins, no permit means default deny, a missing mandatory control holds an otherwise permitted action. |
| Result and integration | Return ordered rule IDs and missing prerequisites with the decision. Dispatch only on explicit allow after a separate fresh enforcement check. |
| Persistence or local state | Keep evaluation pure. Bind a decision receipt to request digest, snapshot and policy revision. Store it only through the caller’s audit transaction. |

Use these boundaries within `packages/policy/src/PolicyEvaluator.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F06](../../../modules/D00-foundation/D00-F06-domain-architecture/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-04.3](../../../modules/D04-operational-governance/PG-04.3-policy-simulation/README.md), [PG-23.1](../../../modules/D04-operational-governance/PG-23.1-observe-only-mode/README.md), [D04-F06](../../../modules/D04-operational-governance/D04-F06-policy-versioning/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**context resolved → rules matched → verdict**

On `MISSING_CONTEXT` stop at the last reliable state. Hold the request, expose missing facts and evaluate a new complete request before allowing any action. Do not infer a later transition from a button click.

## Security and lifecycle

Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions. Authorization uses explicit deterministic rules. A preview or observation has no power to bind a control or approve a request.

Hold the request, expose missing facts and evaluate a new complete request before allowing any action.
