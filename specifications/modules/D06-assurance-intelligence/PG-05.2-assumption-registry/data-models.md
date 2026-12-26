# PG-05.2 · data and ownership

**Write boundary** — Version the claim and predicate independently. Keep observation links per configuration with their exact evaluation result. Historical rows remain immutable.

**Invariant** — Unknown dependencies trigger broader testing or hold. Preserve original claims, explanations and historical evidence.

| Direction | Typed attributes |
| --- | --- |
| Internal input | id (string), version (string), kind (string), owner (string), scope (string), predicate (string), refs (ReadonlyArray<string>) |
| Successful result | record (string), revision (number) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-05.2/`. Private raw evidence stays outside any public build. Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure.
