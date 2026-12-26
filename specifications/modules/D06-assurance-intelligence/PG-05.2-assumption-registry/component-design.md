# AssumptionEditor · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Capture claim statement, owner, scope, predicate version, assumptions, counterexample definition and supporting test IDs. Bound means all required metadata is present. |
| Core behavior | Evaluate each observation under its own context. Record unsuccessful v1 attempts as bounded historical evidence. For a candidate, a valid counterexample takes precedence over prior negative observations. |
| Result and integration | Display contradiction and open revalidation work against affected configurations. Never turn repeated failure to open a latch into proof of permanent inability. |
| Persistence or local state | Version the claim and predicate independently. Keep observation links per configuration with their exact evaluation result. Historical rows remain immutable. |

Use these boundaries within `packages/assurance/src/AssumptionEditor.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-05.1](../../../modules/D06-assurance-intelligence/PG-05.1-assurance-knowledge-graph/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-06.1](../../../modules/D06-assurance-intelligence/PG-06.1-change-impact-analysis/README.md), [PG-06.4](../../../modules/D06-assurance-intelligence/PG-06.4-evidence-applicability/README.md), [PG-08.1](../../../modules/D07-experimentation/PG-08.1-scenario-registry/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**untested → bounded support → challenged → re-evaluated**

On `PREDICATE_MISSING` stop at the last reliable state. Exclude the assumption from sufficient support until a reviewed predicate and scope are available. Do not infer a later transition from a button click.

## Security and lifecycle

Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure. Unknown dependencies trigger broader testing or hold. Preserve original claims, explanations and historical evidence.

Exclude the assumption from sufficient support until a reviewed predicate and scope are available.
