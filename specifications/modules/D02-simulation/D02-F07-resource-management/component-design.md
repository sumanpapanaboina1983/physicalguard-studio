# WorkerBudget · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Serialize admissions by workspace and global budget. Validate maximum bytes, execution deadline and available slots before issuing a unique lease. |
| Core behavior | Queue excess work in bounded FIFO order. A release tombstone prevents duplicate callbacks from decrementing active leases. The matrix starts with an empty queue. |
| Result and integration | Kill a timed-out worker, mark the specific run incomplete and release buffers before admitting exactly one next job. Reset cancels all outstanding workspace leases. |
| Persistence or local state | Maintain active IDs, generation, expiry, bytes and wait order in a supervisor. Reconcile leaked leases on worker exit and refuse requests over the total byte budget. |

Use these boundaries within `packages/simulation/src/WorkerBudget.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-20](../../../modules/D02-simulation/PG-20-simulator-adapter/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-19](../../../modules/D02-simulation/PG-19-experiment-playground/README.md), [PG-26](../../../modules/D07-experimentation/PG-26-parallel-experiments/README.md), [PG-17.3](../../../modules/D10-product-assurance/PG-17.3-performance-cost/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**queued → leased → released or expired**

On `LEASE_EXPIRED` stop at the last reliable state. Terminate the specific worker, reclaim its byte allocation once and admit the next eligible request. Do not infer a later transition from a button click.

## Security and lifecycle

Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted. Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport.

Terminate the specific worker, reclaim its byte allocation once and admit the next eligible request.
