# PG-23.2 · data and ownership

**Write boundary** — Use a scoped outbox with a unique proposal key and compare-and-set consumption. The simulated receiver must also deduplicate IDs.

**Invariant** — Authorization uses explicit deterministic rules. A preview or observation has no power to bind a control or approve a request.

| Direction | Typed attributes |
| --- | --- |
| Internal input | snapshot (Snapshot), proposalId (string), controls (ReadonlyArray<string>) |
| Successful result | dispatchReceipt (Receipt) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-23.2/`. Private raw evidence stays outside any public build. Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions.
