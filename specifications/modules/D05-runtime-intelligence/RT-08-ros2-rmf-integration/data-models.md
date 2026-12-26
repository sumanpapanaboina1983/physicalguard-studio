# RT-08 · data and ownership

**Write boundary** — Capture recording digest, transform revision, topic and source timestamp. Use only local test material and no device credentials.

**Invariant** — Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated.

| Direction | Typed attributes |
| --- | --- |
| Internal input | recording (string), frameMap (ReadonlyArray<Transform>), timeBase (number), robotMap (ReadonlyArray<Edge>) |
| Successful result | samples (ReadonlyArray<Sample>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/deployment-verification/<revision>/RT-08/`. Private raw evidence stays outside any public build. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.
