# PG-07 · data and ownership

**Write boundary** — Freeze the layout and initial object poses into the snapshot. Keep inventory transitions indexed by object and observation sequence. Reject duplicate delivery events.

**Invariant** — Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport.

| Direction | Typed attributes |
| --- | --- |
| Internal input | siteVersion (string), zones (ReadonlyArray<Zone>), fixture (string), startPose (Pose) |
| Successful result | world (string), initialPoses (ReadonlyArray<Pose>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-07/`. Private raw evidence stays outside any public build. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.
