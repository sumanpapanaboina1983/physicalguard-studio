# ManifestCodec · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Validate manifest structure, schema major, unique component IDs and versioned dependencies. Preserve supplier data and declared origin, marking unavailable provenance explicitly. |
| Core behavior | Check that every dependency resolves. Sort unordered components by stable ID, normalize object keys and preserve ordered operations. Calculate a versioned canonical digest. |
| Result and integration | Write the manifest and relationship rows atomically and show changes in the exploded component view. Export schema plus source digest for revalidation. |
| Persistence or local state | Retain original bytes privately, normalized form and digest separately. Use uniqueness per workspace, manifest revision and component ID. Reject partial imports. |

Use these boundaries within `packages/machines/src/ManifestCodec.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-02.1](../../../modules/D03-machine-intelligence/PG-02.1-machine-registry/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-21](../../../modules/D02-simulation/PG-21-robot-controllers/README.md), [PG-02.3](../../../modules/D03-machine-intelligence/PG-02.3-configuration-versioning/README.md), [PG-03.1](../../../modules/D03-machine-intelligence/PG-03.1-capability-registry/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**parsed → resolved → hashed → stored**

On `MISSING_COMPONENT` stop at the last reliable state. Report the owning and referenced component IDs. Correct the source and stage a complete reimport. Do not infer a later transition from a button click.

## Security and lifecycle

Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export. Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts.

Report the owning and referenced component IDs. Correct the source and stage a complete reimport.
