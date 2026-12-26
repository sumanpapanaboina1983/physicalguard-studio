# PG-06.3 · data and ownership

**Write boundary** — Save derived cache entries with their input digests and next expiry. Atomically replace a complete generation. Never trust a partially written cache.

**Invariant** — Unknown dependencies trigger broader testing or hold. Preserve original claims, explanations and historical evidence.

| Direction | Typed attributes |
| --- | --- |
| Internal input | changeId (string), reverseIndex (ReadonlyArray<Edge>), priorAssessment (Assessment) |
| Successful result | requirements (ReadonlyArray<string>), cacheUsed (boolean) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-06.3/`. Private raw evidence stays outside any public build. Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure.
