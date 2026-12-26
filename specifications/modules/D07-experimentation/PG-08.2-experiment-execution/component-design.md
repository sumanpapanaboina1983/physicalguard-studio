# SuiteRunner · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Expand a frozen suite to unique versioned cases. Record requested membership before executing. Send behavior cases to the simulator and governance cases to deterministic fixtures. |
| Core behavior | Assign scoped jobs with time limits and collect independent evaluations keyed by case ID. Preserve completed results on cancellation. Reject unexpected IDs and conflicting duplicate evaluations. |
| Result and integration | Reconcile requested versus final IDs. For the projection incomplete counts every non-pass/non-fail, including stopped jobs. Surface known failures even when another job is incomplete. |
| Persistence or local state | Store suite header, job attempts and terminal trace references separately. Retry creates a new attempt and never silently replaces accepted evidence. |

Use these boundaries within `packages/experiments/src/SuiteRunner.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-08.1](../../../modules/D07-experimentation/PG-08.1-scenario-registry/README.md), [PG-19](../../../modules/D02-simulation/PG-19-experiment-playground/README.md), [PG-08.3](../../../modules/D07-experimentation/PG-08.3-independent-evaluation/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-08.4](../../../modules/D07-experimentation/PG-08.4-targeted-regression/README.md), [PG-26](../../../modules/D07-experimentation/PG-26-parallel-experiments/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**queued → executing → reconciling → terminal**

On `SUITE_INCOMPLETE` stop at the last reliable state. Keep completed case receipts, list missing IDs and create a new bounded attempt for unresolved work. Do not infer a later transition from a button click.

## Security and lifecycle

Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry. Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline.

Keep completed case receipts, list missing IDs and create a new bounded attempt for unresolved work.
