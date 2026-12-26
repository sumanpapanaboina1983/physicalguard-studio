# ScenarioCatalog · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Parse stable scenario ID, revision, cohort, inputs, covered claims, expected predicates, timeout and fixture references. Validate existence and supported predicate versions. |
| Core behavior | Partition the starter catalog into 16 behavior and 20 governance cases. Assign actual claim and assertion links before using the starter descriptions for execution. |
| Result and integration | Publish one immutable catalog revision plus an inverted claim index. Validate mandatory coverage before pointer movement, keeping previous suites resolvable. |
| Persistence or local state | Index by catalog version, scenario ID and revision. Keep expected predicates under independent review and separate from controller labels. |

Use these boundaries within `packages/experiments/src/ScenarioCatalog.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-05.2](../../../modules/D06-assurance-intelligence/PG-05.2-assumption-registry/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-15](../../../modules/D02-simulation/PG-15-additional-scenario-packs/README.md), [PG-08.2](../../../modules/D07-experimentation/PG-08.2-experiment-execution/README.md), [PG-08.3](../../../modules/D07-experimentation/PG-08.3-independent-evaluation/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**draft catalog → references verified → activated**

On `DUPLICATE_REVISION` stop at the last reliable state. Keep the active catalog unchanged and require a unique version for revised scenario content. Do not infer a later transition from a button click.

## Security and lifecycle

Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry. Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline.

Keep the active catalog unchanged and require a unique version for revised scenario content.
