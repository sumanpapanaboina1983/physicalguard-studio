# UsageBudget · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Choose a service and billing period with explicit integer quota units. Unknown allowance means disabled optional work. Use minus one only in this test output for unknown remaining units. |
| Core behavior | Atomically reserve if used plus outstanding reservations plus requested units fit. Bind the reservation to an idempotency key and input digest. |
| Result and integration | Reconcile settled and released units against usage data. Keep pending billing lag, currency and credits separate. Route denials to a labeled local path. |
| Persistence or local state | Create a per-period counter and reservation journal with unique operation key. Hold uncertain provider charges for reconciliation rather than freeing on timeout. |

Use these boundaries within `infrastructure/aws and tests/performance`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F01](../../../modules/D00-foundation/D00-F01-hackathon-compliance/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D00-F05](../../../modules/D00-foundation/D00-F05-cloud-environment/README.md), [D09-F06](../../../modules/D09-ai-intelligence/D09-F06-ai-evaluation-provenance/README.md), [PG-17.3](../../../modules/D10-product-assurance/PG-17.3-performance-cost/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**requested → reserved → settled or released**

On `ALLOWANCE_UNKNOWN` stop at the last reliable state. Disable optional cloud work, retain uncertain reservations and reconcile actual provider usage before reopening. Do not infer a later transition from a button click.

## Security and lifecycle

Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing. Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target.

Disable optional cloud work, retain uncertain reservations and reconcile actual provider usage before reopening.
