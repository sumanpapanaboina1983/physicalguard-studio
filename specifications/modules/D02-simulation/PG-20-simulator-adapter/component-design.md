# SimulatorPort · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Open one session per immutable scene and seed. Count frame zero before stepping. Use the typed session protocol in the companion plan and pin solver, model, worker and substep versions. |
| Core behavior | Run fixed reporting steps independently of rendering. Read contact from the engine and return actual observations. The probe at 37 ticks stops early and must remain inconclusive. |
| Result and integration | Ignore obsolete generations, dispose on failure or exit and preserve the terminal cutoff. The existing scripted Lab must stay visibly separate from measured results. |
| Persistence or local state | Bound the in-memory frame list to the conformance run. Keep run and generation with each message. Save raw observations and engine choice in the spike evidence, with no authorization credit. |

Use these boundaries within `packages/simulation/src/index.ts, adapters/simulation/src/index.ts and apps/bridge/worker.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F06](../../../modules/D00-foundation/D00-F06-domain-architecture/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D01-F03](../../../modules/D01-studio/D01-F03-simulation-workspace/README.md), [PG-07](../../../modules/D02-simulation/PG-07-virtual-warehouse/README.md), [PG-24](../../../modules/D02-simulation/PG-24-simulation-trace-replay/README.md), [D02-F07](../../../modules/D02-simulation/D02-F07-resource-management/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**opening → ready → advancing → terminal → disposed**

On `WORKER_LOAD_FAILED` stop at the last reliable state. Terminate partially opened workers, preserve the last accepted cursor and display Retry or a clearly marked fixture. Reopen under a fresh generation. Do not infer a later transition from a button click.

## Security and lifecycle

Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted. Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport.

Terminate partially opened workers, preserve the last accepted cursor and display Retry or a clearly marked fixture. Reopen under a fresh generation.
