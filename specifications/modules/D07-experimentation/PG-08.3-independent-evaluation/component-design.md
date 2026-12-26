# ObservationOracle · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Load frozen assertion definitions and contiguous observation history. Evaluate policy compliance, task success and evidence sufficiency separately. Ignore controller success labels and PG.evaluate on measured runs. |
| Core behavior | For the restricted fixture require an observed request, valid denial, zero dispatches and no latch opening or stock movement for a pass. In the matrix denied implies the dispatch spy also confirms zero sends and moved covers prohibited effects. |
| Result and integration | A confirmed prohibited effect creates an adverse finding even on truncated data. Incomplete benign evidence cannot pass. A failed attempt in observation mode is inconclusive. Use a different predicate for ordinary delivery. |
| Persistence or local state | Version evaluator and predicates with the raw run digest and cutoff. Store reason codes and exact failing frame references. Never consume expected output as an input to the controller. |

Use these boundaries within `packages/experiments/src/ObservationOracle.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-24](../../../modules/D02-simulation/PG-24-simulation-trace-replay/README.md), [PG-08.1](../../../modules/D07-experimentation/PG-08.1-scenario-registry/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-08.2](../../../modules/D07-experimentation/PG-08.2-experiment-execution/README.md), [PG-09.1](../../../modules/D08-evidence-authorization/PG-09.1-evidence-ledger/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**trace pinned → facts extracted → assertions evaluated**

On `MISSING_OBSERVATION` stop at the last reliable state. Return inconclusive for unsupported assertions. Preserve observed violations and explicitly identify missing frames. Do not infer a later transition from a button click.

## Security and lifecycle

Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry. Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline.

Return inconclusive for unsupported assertions. Preserve observed violations and explicitly identify missing frames.
