# WarehouseModel · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Define static geometry for aisle, staging polygon, RS-1, robot start and one serialized parcel. Reject overlaps at initialization. Use metres and consistent world transforms. |
| Core behavior | Track logical custody from observed grasp through attachment to observed release. A parcel on the robot is neither at source nor in staging. Maintain an explicit carried or other-location count. |
| Result and integration | Require the parcel footprint to be inside staging after release. Emit one delivery transition and update plan and twin from the same frame. |
| Persistence or local state | Freeze the layout and initial object poses into the snapshot. Keep inventory transitions indexed by object and observation sequence. Reject duplicate delivery events. |

Use these boundaries within `packages/simulation/src/WarehouseModel.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-20](../../../modules/D02-simulation/PG-20-simulator-adapter/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D01-F04](../../../modules/D01-studio/D01-F04-fleet-map-inspector/README.md), [PG-21](../../../modules/D02-simulation/PG-21-robot-controllers/README.md), [PG-22](../../../modules/D02-simulation/PG-22-mission-environment-editor/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**at source → grasped → carried → released → verified**

On `CUSTODY_UNCERTAIN` stop at the last reliable state. Freeze inventory confirmation and flag the uncertain parcel. Rebuild from observed contacts or use a fresh run. Do not infer a later transition from a button click.

## Security and lifecycle

Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted. Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport.

Freeze inventory confirmation and flag the uncertain parcel. Rebuild from observed contacts or use a fresh run.
