# D00-F06 · data and ownership

**Write boundary** — Store example bytes and schema version in packages/contracts. Canonicalize object keys, preserve sequence order and never infer trust from a hash.

**Invariant** — Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target.

| Direction | Typed attributes |
| --- | --- |
| Internal input | snapshot (Snapshot), requirements (ReadonlyArray<string>), evidence (ReadonlyArray<Proof>), clock (string) |
| Successful result | assessment (Assessment) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/D00-F06/`. Private raw evidence stays outside any public build. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.
