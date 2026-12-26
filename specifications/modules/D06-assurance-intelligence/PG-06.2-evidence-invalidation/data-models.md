# PG-06.2 · data and ownership

**Write boundary** — Key projections by target fingerprint and evidence ID. Recompute on removal, expiry and policy changes without rewriting historical evidence.

**Invariant** — Unknown dependencies trigger broader testing or hold. Preserve original claims, explanations and historical evidence.

| Direction | Typed attributes |
| --- | --- |
| Internal input | evidenceIds (ReadonlyArray<string>), oldScope (string), newScope (string), impact (ReadonlyArray<string>) |
| Successful result | dispositions (ReadonlyArray<Reason>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-06.2/`. Private raw evidence stays outside any public build. Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure.
