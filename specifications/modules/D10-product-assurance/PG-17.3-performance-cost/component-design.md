# LoadReport · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Freeze the device profile, network, revision and workload. Separate cold-start samples from five warmups and at least 30 subsequent measured journeys. |
| Core behavior | Preserve raw failures, elapsed milliseconds, peak workers, cleanup counts and asset bytes. Compute p50 and nearest-rank p95 per platform without mixing runs. |
| Result and integration | Reconcile dated provider usage, credits and currency by service. Missing billing remains unknown. A leaked worker fails this check regardless of speed. |
| Persistence or local state | Write a raw sample file, environment manifest, calculation script version and sanitized billing reference. Exclude warmups from distributions and preserve failed attempts separately. |

Use these boundaries within `tests/performance`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F09](../../../modules/D00-foundation/D00-F09-cost-monitoring/README.md), [D02-F07](../../../modules/D02-simulation/D02-F07-resource-management/README.md), [PG-16](../../../modules/D07-experimentation/PG-16-benchmarking/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-18.3](../../../modules/D10-product-assurance/PG-18.3-compliance-evidence/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**workload frozen → sampled → reconciled → reported**

On `MEASUREMENT_INCOMPLETE` stop at the last reliable state. Label missing figures unmeasured, retain all raw observations and rerun the same workload on the pinned environment. Do not infer a later transition from a button click.

## Security and lifecycle

Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material. A guessed value, test fixture or empty job cannot be evidence of a successful release.

Label missing figures unmeasured, retain all raw observations and rerun the same workload on the pinned environment.
