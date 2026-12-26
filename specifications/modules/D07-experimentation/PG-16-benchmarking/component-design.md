# BenchmarkHarness · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Freeze inputs and label affected cases independently. Run the unfiltered reference first and then the selector against the same snapshot. Preserve IDs, elapsed times and comparison cohorts. |
| Core behavior | Use packages/experiments/compare.mjs to compare results, missed affected cases, missed failures and gate agreement. Also verify independent proof reuse correctness and invariants outside that helper. |
| Result and integration | Calculate 100 times the count difference divided by the full count only when valid. The fixture uses minus one for suppressed output. Show unavailable in Studio. Never equate test-count reduction to time saved. |
| Persistence or local state | Keep raw per-case results, snapshot, labels and classifier revision. Persist separate repetitions and elapsed times. Demo numbers must be traceable to actual runs. |

Use these boundaries within `packages/experiments/src/compare.mjs and a separate BenchmarkHarness caller`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-08.4](../../../modules/D07-experimentation/PG-08.4-targeted-regression/README.md), [PG-10.1](../../../modules/D08-evidence-authorization/PG-10.1-release-gate/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D01-F08](../../../modules/D01-studio/D01-F08-guided-demo/README.md), [PG-29](../../../modules/D07-experimentation/PG-29-comparative-experiments/README.md), [PG-17.3](../../../modules/D10-product-assurance/PG-17.3-performance-cost/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**inputs frozen → reference run → targeted run → compared**

On `BENCHMARK_MISS` stop at the last reliable state. Suppress reduction, link the missed IDs and correct the selector. Rerun both branches with identical verified inputs. Do not infer a later transition from a button click.

## Security and lifecycle

Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry. Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline.

Suppress reduction, link the missed IDs and correct the selector. Rerun both branches with identical verified inputs.
