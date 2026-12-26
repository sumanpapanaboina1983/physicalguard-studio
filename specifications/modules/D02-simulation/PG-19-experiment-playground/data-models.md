# PG-19 · data and ownership

**Write boundary** — Maintain a run header and per-lane cursor. Uniqueness covers workspace, snapshot and request key. Release each reserved slot on every terminal path.

**Invariant** — Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport.

| Direction | Typed attributes |
| --- | --- |
| Internal input | snapshotId (string), scenarioId (string), seed (number), label (string) |
| Successful result | runId (string), state (string) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-19/`. Private raw evidence stays outside any public build. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.
