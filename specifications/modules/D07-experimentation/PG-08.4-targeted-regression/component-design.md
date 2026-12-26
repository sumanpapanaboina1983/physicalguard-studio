# TestSelector · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Collect mandatory invariants from current policy even when the user requests a smaller suite. Add tests mapped to affected claims and those needing replacement evidence. |
| Core behavior | Full coverage is required for missing mappings. The projection uses a tiny catalog containing RT-1, RT-2 and an independent third check. Both means RT-1 plus RT-2. No mandatory check is a synthetic policy variant only. |
| Result and integration | Deduplicate selected IDs and return a positive reason for every inclusion plus proof of applicability for each exclusion. An empty or inconsistent required set must hold for review. |
| Persistence or local state | Bind selection to snapshot, catalog, impact and policy versions. Store exclusions separately for verification against independent labels. |

Use these boundaries within `packages/experiments/src/TestSelector.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-06.3](../../../modules/D06-assurance-intelligence/PG-06.3-incremental-assurance/README.md), [PG-08.2](../../../modules/D07-experimentation/PG-08.2-experiment-execution/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-16](../../../modules/D07-experimentation/PG-16-benchmarking/README.md), [PG-10.1](../../../modules/D08-evidence-authorization/PG-10.1-release-gate/README.md), [PG-13.3](../../../modules/D09-ai-intelligence/PG-13.3-remediation-advisor/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**requirements loaded → cases selected → coverage reconciled**

On `MAPPING_UNKNOWN` stop at the last reliable state. Expand to the complete pinned inventory. Hold if the available cases cannot cover all mandatory claims. Do not infer a later transition from a button click.

## Security and lifecycle

Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry. Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline.

Expand to the complete pinned inventory. Hold if the available cases cannot cover all mandatory claims.
