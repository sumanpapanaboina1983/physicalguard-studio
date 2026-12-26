# PG-18.3 · data and ownership

**Write boundary** — Maintain a private register with sanitized references and separate public index. No identity or payment documents in a public source tree.

**Invariant** — A guessed value, test fixture or empty job cannot be evidence of a successful release.

| Direction | Typed attributes |
| --- | --- |
| Internal input | requirement (string), artifact (string), revision (string), reviewer (string) |
| Successful result | disposition (string), reasons (ReadonlyArray<Reason>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/hackathon-compliance/<revision>/PG-18.3/`. Private raw evidence stays outside any public build. Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material.
