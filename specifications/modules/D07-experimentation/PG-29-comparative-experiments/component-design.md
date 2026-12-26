# RemediationMatrix · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Compare alternatives with a reviewed list of allowed input differences. Freeze goals, site, seed set, hardware class and coverage. Require complete measurements for both. |
| Core behavior | Eliminate violating variants before optimizing time or cost. In the matrix both meet measurement requirements and fast takes 3 s versus 6 s for slow. Only compliance and comparability vary. |
| Result and integration | Display feasible alternatives, metric tradeoffs and excluded reasons. A suggested option opens a separate review and cannot issue approval. |
| Persistence or local state | Bind a report to both snapshot references and objective version. Store original units, sample counts and confidence notes. Do not overwrite earlier comparisons. |

Use these boundaries within `packages/experiments/src/RemediationMatrix.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-16](../../../modules/D07-experimentation/PG-16-benchmarking/README.md), [PG-10.1](../../../modules/D08-evidence-authorization/PG-10.1-release-gate/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — None. Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**comparable → constraints applied → feasible set ranked**

On `COVERAGE_MISMATCH` stop at the last reliable state. Withhold the recommendation and link the missing measurements for each affected variant. Do not infer a later transition from a button click.

## Security and lifecycle

Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry. Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline.

Withhold the recommendation and link the missing measurements for each affected variant.
