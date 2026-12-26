# PG-17.2 · data and ownership

**Write boundary** — Retain role labels, expected response category, observed counts and redacted correlation IDs. Never save credentials or full session headers.

**Invariant** — A guessed value, test fixture or empty job cannot be evidence of a successful release.

| Direction | Typed attributes |
| --- | --- |
| Internal input | scopeA (string), scopeB (string), role (string), recordId (string) |
| Successful result | findings (ReadonlyArray<Finding>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/security-verification/<revision>/PG-17.2/`. Private raw evidence stays outside any public build. Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material.
