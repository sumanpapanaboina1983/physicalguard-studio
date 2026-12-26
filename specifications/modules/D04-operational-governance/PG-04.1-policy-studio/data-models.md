# PG-04.1 · data and ownership

**Write boundary** — Use a scoped draft revision with author and edit timestamp. Keep publication under D04-F06 and redact sensitive principal metadata.

**Invariant** — Authorization uses explicit deterministic rules. A preview or observation has no power to bind a control or approve a request.

| Direction | Typed attributes |
| --- | --- |
| Internal input | policyId (string), actor (string), action (string), asset (string), site (string), requirements (ReadonlyArray<string>) |
| Successful result | draftId (string), diagnostics (ReadonlyArray<Reason>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-04.1/`. Private raw evidence stays outside any public build. Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions.
