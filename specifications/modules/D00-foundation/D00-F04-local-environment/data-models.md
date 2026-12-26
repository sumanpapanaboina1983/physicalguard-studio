# D00-F04 · data and ownership

**Write boundary** — Key fixtures by namespace, generation and record ID. Keep seed data immutable and never use a cloud connection in the reset path.

**Invariant** — Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target.

| Direction | Typed attributes |
| --- | --- |
| Internal input | namespace (string), fixtureVersion (string), clock (string) |
| Successful result | session (string), generation (number), machineIds (ReadonlyArray<string>), evidenceIds (ReadonlyArray<string>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/visual-verification/<revision>/D00-F04/`. Private raw evidence stays outside any public build. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.
