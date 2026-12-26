# TraceRecorder · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Validate run identity, ordered sequence and monotonic time on append. Finalize with immutable terminal status, last accepted frame and recording version. |
| Core behavior | Seek by binary search to the greatest observed index at or before the bounded cursor. Clamp future seeks. Only a complete terminal frame can display a completed evaluation, read from its stored result. |
| Result and integration | Read stored event and pose tracks into both renderers. Never invoke PG.recordRun or execute the controller in replay. A truncated trace is inconclusive. |
| Persistence or local state | Key chunks by workspace, run and sequence range. Preserve original bytes and digest. Reject conflicting duplicate frames and all appends past finalization. |

Use these boundaries within `packages/simulation/src/TraceRecorder.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-20](../../../modules/D02-simulation/PG-20-simulator-adapter/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D01-F05](../../../modules/D01-studio/D01-F05-comparative-visualization/README.md), [PG-03.2](../../../modules/D03-machine-intelligence/PG-03.2-capability-observation/README.md), [PG-23.1](../../../modules/D04-operational-governance/PG-23.1-observe-only-mode/README.md), [RT-01](../../../modules/D05-runtime-intelligence/RT-01-fleet-telemetry/README.md), [PG-08.3](../../../modules/D07-experimentation/PG-08.3-independent-evaluation/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**append → sealed → replay → cutoff reached**

On `TRACE_GAP` stop at the last reliable state. Display the last contiguous point and an inconclusive outcome. Do not fill missing frames with scripted motion. Do not infer a later transition from a button click.

## Security and lifecycle

Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted. Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport.

Display the last contiguous point and an inconclusive outcome. Do not fill missing frames with scripted motion. Stop replay at the recorded cutoff. Never send older stopped data to PG.evaluate to recreate a successful result.
