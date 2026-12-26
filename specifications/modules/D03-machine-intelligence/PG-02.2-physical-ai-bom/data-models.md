# PG-02.2 · data and ownership

**Write boundary** — Retain original bytes privately, normalized form and digest separately. Use uniqueness per workspace, manifest revision and component ID. Reject partial imports.

**Invariant** — Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts.

| Direction | Typed attributes |
| --- | --- |
| Internal input | schemaVersion (string), components (ReadonlyArray<Component>), dependencies (ReadonlyArray<Edge>), source (string) |
| Successful result | manifestRef (string), digest (string) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-02.2/`. Private raw evidence stays outside any public build. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.
