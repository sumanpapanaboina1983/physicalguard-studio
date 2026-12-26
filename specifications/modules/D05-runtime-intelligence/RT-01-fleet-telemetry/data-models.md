# RT-01 · data and ownership

**Write boundary** — Keep a bounded recent-sample buffer and per-stream checkpoints. Do not write every animation frame to cloud storage.

**Invariant** — Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated.

| Direction | Typed attributes |
| --- | --- |
| Internal input | machineId (string), runId (string), seq (number), timeMs (number), pose (Pose), speed (number) |
| Successful result | latest (Sample) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/RT-01/`. Private raw evidence stays outside any public build. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.
