# TelemetryReducer · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Validate finite pose, speed, units, timestamps and machine mapping. Maintain a high-water mark per workspace, machine, mission and stream epoch. |
| Core behavior | Ignore old packets, deduplicate repeats and flag sequence gaps. A newer gap pose is display-only until reconciliation. Freeze old data as stale on epoch change. |
| Result and integration | On reconnect obtain a trusted snapshot then rebase the local cursor. Throttle display updates independently of observation ingest. |
| Persistence or local state | Keep a bounded recent-sample buffer and per-stream checkpoints. Do not write every animation frame to cloud storage. |

Use these boundaries within `packages/runtime/src/TelemetryReducer.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-24](../../../modules/D02-simulation/PG-24-simulation-trace-replay/README.md), [D01-F04](../../../modules/D01-studio/D01-F04-fleet-map-inspector/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [RT-02](../../../modules/D05-runtime-intelligence/RT-02-behavior-monitoring/README.md), [RT-08](../../../modules/D05-runtime-intelligence/RT-08-ros2-rmf-integration/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**connected → synchronized → degraded → resynchronized**

On `EPOCH_CHANGED` stop at the last reliable state. Label the last reading stale, request a full authorized state and bind a fresh stream cursor. Do not infer a later transition from a button click.

## Security and lifecycle

Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim. Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated.

Label the last reading stale, request a full authorized state and bind a fresh stream cursor.
