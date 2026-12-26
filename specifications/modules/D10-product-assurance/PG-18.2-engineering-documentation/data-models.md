# PG-18.2 · data and ownership

**Write boundary** — Pin reproduction log to the source commit and notice inventory digest. Keep the public export separate from internal references and evidence.

**Invariant** — A guessed value, test fixture or empty job cannot be evidence of a successful release.

| Direction | Typed attributes |
| --- | --- |
| Internal input | revision (string), commands (ReadonlyArray<string>), licenses (ReadonlyArray<string>), assets (ReadonlyArray<string>) |
| Successful result | inventory (ReadonlyArray<Proof>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/hackathon-compliance/<revision>/PG-18.2/`. Private raw evidence stays outside any public build. Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material.
