# ManifestDiff · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Index both manifests by stable component ID and inspect the sorted union. Differentiate a component absent from a present component with missing metadata. |
| Core behavior | Compare normalized versions, bounds and dependency references. Explain changed paths and avoid treating list reordering as a change. |
| Result and integration | Emit disjoint change buckets and explicit unknowns for downstream impact traversal. A missing version never proves equality. |
| Persistence or local state | Store optional immutable comparison keyed by both manifest digests and diff algorithm version. Never patch source manifests while comparing. |

Use these boundaries within `packages/machines/src/ManifestDiff.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-02.3](../../../modules/D03-machine-intelligence/PG-02.3-configuration-versioning/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-03.3](../../../modules/D03-machine-intelligence/PG-03.3-capability-drift/README.md), [PG-14](../../../modules/D03-machine-intelligence/PG-14-configuration-ingestion/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**manifests resolved → compared → change set**

On `INCOMPLETE_METADATA` stop at the last reliable state. Mark the affected path unknown and request a complete manifest. Keep the original diff reproducible. Do not infer a later transition from a button click.

## Security and lifecycle

Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export. Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts.

Mark the affected path unknown and request a complete manifest. Keep the original diff reproducible.
