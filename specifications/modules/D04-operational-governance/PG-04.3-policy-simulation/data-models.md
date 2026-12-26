# PG-04.3 · data and ownership

**Write boundary** — Cache preview results only inside the active form, invalidating on input change. Persistent writes in the matrix count changes to governance records.

**Invariant** — Authorization uses explicit deterministic rules. A preview or observation has no power to bind a control or approve a request.

| Direction | Typed attributes |
| --- | --- |
| Internal input | draft (string), request (Intent), assumedAuthorization (boolean) |
| Successful result | ruleTrace (ReadonlyArray<Reason>), verdict (string) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-04.3/`. Private raw evidence stays outside any public build. Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions.
