# PG-06.4 · data and ownership

**Write boundary** — Persist applicability projections under evidence ID and exact target revision with a maximum validity time. Re-evaluate after scope change or expiry.

**Invariant** — Unknown dependencies trigger broader testing or hold. Preserve original claims, explanations and historical evidence.

| Direction | Typed attributes |
| --- | --- |
| Internal input | record (Proof), targetScope (string), dependencyRefs (ReadonlyArray<string>), now (string) |
| Successful result | status (string), reasons (ReadonlyArray<Reason>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-06.4/`. Private raw evidence stays outside any public build. Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure.
