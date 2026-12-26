# PG-06.1 · data and ownership

**Write boundary** — Index by source digest, target digest, graph and rule revision. Cap displayed path expansion, never silently truncate required dependencies.

**Invariant** — Unknown dependencies trigger broader testing or hold. Preserve original claims, explanations and historical evidence.

| Direction | Typed attributes |
| --- | --- |
| Internal input | diff (ReadonlyArray<Change>), graphVersion (string), scope (string) |
| Successful result | affected (ReadonlyArray<string>), unknown (ReadonlyArray<string>), paths (ReadonlyArray<Edge>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-06.1/`. Private raw evidence stays outside any public build. Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure.
