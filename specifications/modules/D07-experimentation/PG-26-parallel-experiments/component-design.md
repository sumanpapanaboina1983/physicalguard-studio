# BranchPool · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Freeze a base snapshot and derive independent branch IDs, patches and random streams. Copy mutable state for each worker and share only immutable assets. |
| Core behavior | Admit through the resource supervisor. Maintain bounded concurrency, per-job deadlines and deterministic reporting order independent of completion order. |
| Result and integration | On crash preserve sibling results and release only the crashed lease. The matrix assumes all non-crashed jobs finish successfully and workers overlap up to capacity. |
| Persistence or local state | Keep a branch-to-lease mapping plus an immutable terminal record. Reconcile callbacks using branch ID and generation. Never retry by overwriting a finished branch. |

Use these boundaries within `packages/experiments/src/BranchPool.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-08.2](../../../modules/D07-experimentation/PG-08.2-experiment-execution/README.md), [D02-F07](../../../modules/D02-simulation/D02-F07-resource-management/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — None. Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**branches created → leased → running → reconciled**

On `BRANCH_FAILED` stop at the last reliable state. Release the failed branch only. Preserve valid siblings and disallow a complete comparison until the failed branch is rerun. Do not infer a later transition from a button click.

## Security and lifecycle

Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry. Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline.

Release the failed branch only. Preserve valid siblings and disallow a complete comparison until the failed branch is rerun.
