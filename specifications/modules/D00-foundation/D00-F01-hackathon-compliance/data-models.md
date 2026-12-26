# D00-F01 · data and ownership

**Write boundary** — Keep rule version, reviewed URL and date with the register. Commit only sanitized statuses. Never persist personal eligibility files in the app.

**Invariant** — Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target.

| Direction | Typed attributes |
| --- | --- |
| Internal input | ruleVersion (string), teamSize (number), category (string), requirements (ReadonlyArray<Proof>) |
| Successful result | blockers (ReadonlyArray<Reason>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/hackathon-compliance/<revision>/D00-F01/`. Private raw evidence stays outside any public build. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.
