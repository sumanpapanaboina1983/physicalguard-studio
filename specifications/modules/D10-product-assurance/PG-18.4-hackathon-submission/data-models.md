# PG-18.4 · data and ownership

**Write boundary** — Record the reviewed release manifest and sanitized timestamps. Distinguish ready for owner review, submitted and confirmed. Never turn a local green status into a receipt.

**Invariant** — A guessed value, test fixture or empty job cannot be evidence of a successful release.

| Direction | Typed attributes |
| --- | --- |
| Internal input | category (string), links (ReadonlyArray<string>), wordCount (number), duration (number), rights (boolean), disclosure (boolean) |
| Successful result | readiness (string), blockers (ReadonlyArray<Reason>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/hackathon-compliance/<revision>/PG-18.4/`. Private raw evidence stays outside any public build. Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material.
