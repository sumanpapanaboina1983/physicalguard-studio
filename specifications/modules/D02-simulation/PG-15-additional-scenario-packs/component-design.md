# PackLoader · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Parse the pack manifest as data. Require supported schema, asset digests, license records and bounded sizes. Refuse executable content and unresolved paths. |
| Core behavior | Stage a namespaced scenario index, capability assumptions and expected observations. Verify references and avoid ID collisions with the base catalog. |
| Result and integration | Activate through a single catalog pointer update. Preserve in-flight pinned runs when a newer pack activates or is removed. |
| Persistence or local state | Keep versioned assets and license receipts separate from enabled-pack state. Roll activation back to the prior pointer on failed smoke checks. |

Use these boundaries within `packages/simulation/src/PackLoader.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-08.1](../../../modules/D07-experimentation/PG-08.1-scenario-registry/README.md), [PG-22](../../../modules/D02-simulation/PG-22-mission-environment-editor/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — None. Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**inspected → staged → validated → activated**

On `PACK_REJECTED` stop at the last reliable state. Delete the temporary namespace, list missing rights or assets and leave the previous pack pointer in force. Do not infer a later transition from a button click.

## Security and lifecycle

Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted. Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport.

Delete the temporary namespace, list missing rights or assets and leave the previous pack pointer in force.
