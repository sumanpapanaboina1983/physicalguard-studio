# D00-F08 · data and ownership

**Write boundary** — Associate reports with commit, lock digest, environment and attempt. A prior green report cannot replace a failed rerun.

**Invariant** — Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target.

| Direction | Typed attributes |
| --- | --- |
| Internal input | commit (string), lockHash (string), suites (ReadonlyArray<Suite>) |
| Successful result | report (ReadonlyArray<Suite>), allowed (boolean) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/integration-tests/<revision>/D00-F08/`. Private raw evidence stays outside any public build. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.
