# PG-09.2 · data and ownership

**Write boundary** — Persist the assessment and evidence revision, never rewrite source provenance. Recheck on use to catch missing records and time-based expiry.

**Invariant** — Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable.

| Direction | Typed attributes |
| --- | --- |
| Internal input | evidenceRef (string), scope (string), requirements (ReadonlyArray<string>), clock (string) |
| Successful result | dimensions (ReadonlyArray<Reason>), sufficient (boolean) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-09.2/`. Private raw evidence stays outside any public build. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.
