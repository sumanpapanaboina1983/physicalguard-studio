# ReleaseGate · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Resolve policy and assumptions server-side, union invariants and affected checks and require a valid proof for every dependency. The fixture treats other checks as fully satisfied. |
| Core behavior | Accumulate every blocker in deterministic order. The matrix shows the first reason. Include predicates, controls, rule and graph versions, exact evidence IDs and expiry in a canonical assessment fingerprint. |
| Result and integration | Return held or eligible with reasons and next checks. Never write an approval here. Recompute inside the review transaction and reject any changed basis. |
| Persistence or local state | Persist a scoped assessment snapshot and immutable input list. Never read eligibility from a client flag. Resolve clock and authorization from trusted services. |

Use these boundaries within `packages/authorization/src/ReleaseGate.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-09.2](../../../modules/D08-evidence-authorization/PG-09.2-evidence-trust/README.md), [PG-06.3](../../../modules/D06-assurance-intelligence/PG-06.3-incremental-assurance/README.md), [PG-08.4](../../../modules/D07-experimentation/PG-08.4-targeted-regression/README.md), [PG-23.2](../../../modules/D04-operational-governance/PG-23.2-enforcement-mode/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-16](../../../modules/D07-experimentation/PG-16-benchmarking/README.md), [PG-29](../../../modules/D07-experimentation/PG-29-comparative-experiments/README.md), [PG-11.1](../../../modules/D08-evidence-authorization/PG-11.1-human-approval/README.md), [PG-13.1](../../../modules/D09-ai-intelligence/PG-13.1-governance-copilot/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**facts loaded → obligations resolved → eligible or held**

On `GATE_HELD` stop at the last reliable state. List each unmet obligation with its source. Recompute against a fresh snapshot after remediation. Do not infer a later transition from a button click.

## Security and lifecycle

Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag. Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable.

List each unmet obligation with its source. Recompute against a fresh snapshot after remediation.
