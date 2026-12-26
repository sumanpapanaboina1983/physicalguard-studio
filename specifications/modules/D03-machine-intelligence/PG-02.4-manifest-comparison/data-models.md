# PG-02.4 · data and ownership

**Write boundary** — Store optional immutable comparison keyed by both manifest digests and diff algorithm version. Never patch source manifests while comparing.

**Invariant** — Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts.

| Direction | Typed attributes |
| --- | --- |
| Internal input | baseRef (string), candidateRef (string) |
| Successful result | added (ReadonlyArray<string>), removed (ReadonlyArray<string>), changed (ReadonlyArray<Change>), unknown (ReadonlyArray<string>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-02.4/`. Private raw evidence stays outside any public build. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.
