# PG-14 · data and ownership

**Write boundary** — Commit the change receipt, candidate and durable outbox atomically. Deduplicate impact jobs by candidate revision. Do not log full supplier payloads.

**Invariant** — Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts.

| Direction | Typed attributes |
| --- | --- |
| Internal input | source (string), eventId (string), before (string), after (string) |
| Successful result | impactRef (string), candidateId (string) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-14/`. Private raw evidence stays outside any public build. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.
