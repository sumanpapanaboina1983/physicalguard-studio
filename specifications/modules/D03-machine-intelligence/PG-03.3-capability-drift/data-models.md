# PG-03.3 · data and ownership

**Write boundary** — Key the drift report to both profile digests and comparison context. Preserve an explicit reason for every incomparable dimension.

**Invariant** — Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts.

| Direction | Typed attributes |
| --- | --- |
| Internal input | old (ReadonlyArray<Capability>), new (ReadonlyArray<Capability>), scope (string) |
| Successful result | driftSet (ReadonlyArray<Change>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-03.3/`. Private raw evidence stays outside any public build. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.
