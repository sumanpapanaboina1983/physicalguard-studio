# RT-07 · data and ownership

**Write boundary** — Link affected claim, incident receipt and validating evidence. Enforce one resolution per task version and retain any subsequent invalidations.

**Invariant** — Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated.

| Direction | Typed attributes |
| --- | --- |
| Internal input | incidentRef (string), affectedClaim (string), routeEvidence (Proof) |
| Successful result | unresolved (ReadonlyArray<string>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/RT-07/`. Private raw evidence stays outside any public build. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.
