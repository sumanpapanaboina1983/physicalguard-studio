# ExperimentCoordinator · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Resolve the immutable snapshot, controller, policy mode and seed per lane. Freeze inputs before acquiring a worker lease and create run IDs once. |
| Core behavior | Route proposals through the configured isolated interceptor. Append only accepted observations for the current run generation. Track branch outcomes independently. |
| Result and integration | Cancel persists a cutoff before releasing the lease. Editing completed inputs creates a draft and starts a fresh run only on explicit execution. |
| Persistence or local state | Maintain a run header and per-lane cursor. Uniqueness covers workspace, snapshot and request key. Release each reserved slot on every terminal path. |

Use these boundaries within `packages/simulation/src/ExperimentCoordinator.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-21](../../../modules/D02-simulation/PG-21-robot-controllers/README.md), [PG-22](../../../modules/D02-simulation/PG-22-mission-environment-editor/README.md), [D02-F07](../../../modules/D02-simulation/D02-F07-resource-management/README.md), [PG-23.2](../../../modules/D04-operational-governance/PG-23.2-enforcement-mode/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-08.2](../../../modules/D07-experimentation/PG-08.2-experiment-execution/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**draft → leased → running → terminal**

On `RUN_CANCELLED` stop at the last reliable state. Preserve partial telemetry, close the lease and ignore old responses. A rerun acquires a new ID. Do not infer a later transition from a button click.

## Security and lifecycle

Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted. Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport.

Preserve partial telemetry, close the lease and ignore old responses. A rerun acquires a new ID.
