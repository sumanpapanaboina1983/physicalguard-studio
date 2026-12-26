# D02-F07 · data and ownership

**Write boundary** — Maintain active IDs, generation, expiry, bytes and wait order in a supervisor. Reconcile leaked leases on worker exit and refuse requests over the total byte budget.

**Invariant** — Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport.

| Direction | Typed attributes |
| --- | --- |
| Internal input | workspace (string), run (string), deadline (string), byteLimit (number) |
| Successful result | leaseId (string), expiresAt (string) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/D02-F07/`. Private raw evidence stays outside any public build. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.
