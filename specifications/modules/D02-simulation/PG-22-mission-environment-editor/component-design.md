# SnapshotBuilder · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Clone the mission and environment draft from an immutable source. Normalize all distances, verify positive zone sizes, referenced assets and a reachable target inside map bounds. |
| Core behavior | Compute a human-readable diff of site, target, boundary and seed. Highlight invalid fields and render a non-authoritative preview. |
| Result and integration | On Save validate again at the server with parent revision. Insert a new snapshot and return the diff and ID. Discard draft leaves the baseline untouched. |
| Persistence or local state | Index immutable snapshots by workspace and parent. Reuse the result for a repeated request key. A changed request under the same key conflicts. |

Use these boundaries within `packages/simulation/src/SnapshotBuilder.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-07](../../../modules/D02-simulation/PG-07-virtual-warehouse/README.md), [PG-02.3](../../../modules/D03-machine-intelligence/PG-02.3-configuration-versioning/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-19](../../../modules/D02-simulation/PG-19-experiment-playground/README.md), [PG-15](../../../modules/D02-simulation/PG-15-additional-scenario-packs/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**draft → validated → diff reviewed → snapshot saved**

On `INVALID_ZONE` stop at the last reliable state. Keep the unsaved draft, focus the offending dimension, recalculate bounds and require an explicit new save. Do not infer a later transition from a button click.

## Security and lifecycle

Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted. Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport.

Keep the unsaved draft, focus the offending dimension, recalculate bounds and require an explicit new save.
