# PG-02.3 · data and ownership

**Write boundary** — Keep branch pointer and immutable history in separate tables. Bind parent, candidate and request receipt within one transaction. Never clone approval fields.

**Invariant** — Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts.

| Direction | Typed attributes |
| --- | --- |
| Internal input | machineId (string), parentId (string), expectedRevision (number), patch (ReadonlyArray<Change>) |
| Successful result | candidateId (string), revision (number) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-02.3/`. Private raw evidence stays outside any public build. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.
