# D00-F03 · data and ownership

**Write boundary** — Track a baseline tree digest and six route names in the bootstrap report. Restore only this invocation’s newly created metadata on failure.

**Invariant** — Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target.

| Direction | Typed attributes |
| --- | --- |
| Internal input | nodeVersion (string), sourceDigest (string), workspaceMap (ReadonlyArray<string>) |
| Successful result | workspace (string), filesAdded (ReadonlyArray<string>), preserved (ReadonlyArray<string>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/visual-verification/<revision>/D00-F03/`. Private raw evidence stays outside any public build. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.
