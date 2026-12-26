# PG-24 · data and ownership

**Write boundary** — Key chunks by workspace, run and sequence range. Preserve original bytes and digest. Reject conflicting duplicate frames and all appends past finalization.

**Invariant** — Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport.

| Direction | Typed attributes |
| --- | --- |
| Internal input | runId (string), seq (number), timeMs (number), event (Event) |
| Successful result | cursor (string), cutoff (number) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-24/`. Private raw evidence stays outside any public build. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.
