# PG-23.1 · data and ownership

**Write boundary** — Freeze sandbox and mode at run creation. Record proposal, counterfactual verdict and observed outcome under distinct IDs. Never expose an external transport.

**Invariant** — Authorization uses explicit deterministic rules. A preview or observation has no power to bind a control or approve a request.

| Direction | Typed attributes |
| --- | --- |
| Internal input | runId (string), simulationScope (string), proposal (Intent) |
| Successful result | wouldVerdict (string), observedEffect (ReadonlyArray<Event>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-23.1/`. Private raw evidence stays outside any public build. Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions.
