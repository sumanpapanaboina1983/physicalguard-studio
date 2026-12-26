# PG-17.3 · data and ownership

**Write boundary** — Write a raw sample file, environment manifest, calculation script version and sanitized billing reference. Exclude warmups from distributions and preserve failed attempts separately.

**Invariant** — A guessed value, test fixture or empty job cannot be evidence of a successful release.

| Direction | Typed attributes |
| --- | --- |
| Internal input | build (string), device (string), workload (string), period (string) |
| Successful result | latencyMs (ReadonlyArray<number>), bytes (number), cost (Cost) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/deployment-verification/<revision>/PG-17.3/`. Private raw evidence stays outside any public build. Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material.
