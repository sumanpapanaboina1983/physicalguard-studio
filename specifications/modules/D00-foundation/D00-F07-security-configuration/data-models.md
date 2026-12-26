# D00-F07 · data and ownership

**Write boundary** — Partition business keys by workspace and check membership in the query. Persist only a token digest and expiry. Redact headers from logs.

**Invariant** — Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target.

| Direction | Typed attributes |
| --- | --- |
| Internal input | seedVersion (string) |
| Successful result | expiresAt (string), generation (number) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/security-verification/<revision>/D00-F07/`. Private raw evidence stays outside any public build. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.
