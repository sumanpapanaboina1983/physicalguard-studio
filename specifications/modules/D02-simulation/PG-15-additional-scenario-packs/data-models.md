# PG-15 · data and ownership

**Write boundary** — Keep versioned assets and license receipts separate from enabled-pack state. Roll activation back to the prior pointer on failed smoke checks.

**Invariant** — Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport.

| Direction | Typed attributes |
| --- | --- |
| Internal input | version (string), scenarios (ReadonlyArray<string>), assets (ReadonlyArray<string>), license (Proof) |
| Successful result | packRef (string) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-15/`. Private raw evidence stays outside any public build. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.
