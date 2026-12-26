# PG-10.1 · data and ownership

**Write boundary** — Persist a scoped assessment snapshot and immutable input list. Never read eligibility from a client flag. Resolve clock and authorization from trusted services.

**Invariant** — Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable.

| Direction | Typed attributes |
| --- | --- |
| Internal input | candidateId (string), scopeId (string) |
| Successful result | fingerprint (string), missing (ReadonlyArray<Reason>), status (string) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-10.1/`. Private raw evidence stays outside any public build. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.
