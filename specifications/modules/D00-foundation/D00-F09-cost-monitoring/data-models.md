# D00-F09 · data and ownership

**Write boundary** — Create a per-period counter and reservation journal with unique operation key. Hold uncertain provider charges for reconciliation rather than freeing on timeout.

**Invariant** — Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target.

| Direction | Typed attributes |
| --- | --- |
| Internal input | service (string), plan (string), limit (number), consumed (number), period (string), units (number), requestId (string) |
| Successful result | action (string), remaining (number) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/deployment-verification/<revision>/D00-F09/`. Private raw evidence stays outside any public build. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.
