# PG-04.2 · data and ownership

**Write boundary** — Keep evaluation pure. Bind a decision receipt to request digest, snapshot and policy revision. Store it only through the caller’s audit transaction.

**Invariant** — Authorization uses explicit deterministic rules. A preview or observation has no power to bind a control or approve a request.

| Direction | Typed attributes |
| --- | --- |
| Internal input | ruleSet (ReadonlyArray<Rule>), principal (string), action (string), asset (string), scope (string), controls (ReadonlyArray<string>) |
| Successful result | verdict (string), reasons (ReadonlyArray<Reason>), matched (ReadonlyArray<string>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-04.2/`. Private raw evidence stays outside any public build. Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions.
