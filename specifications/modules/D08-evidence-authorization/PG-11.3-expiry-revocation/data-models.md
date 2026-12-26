# PG-11.3 · data and ownership

**Write boundary** — Make revocation append-only and idempotent per request. Expire cached projections at the earliest relevant dependency boundary. Return unavailable if live facts cannot be checked.

**Invariant** — Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable.

| Direction | Typed attributes |
| --- | --- |
| Internal input | passportId (string), requestedScope (string), now (string), revocations (ReadonlyArray<string>) |
| Successful result | valid (boolean), reasons (ReadonlyArray<Reason>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-11.3/`. Private raw evidence stays outside any public build. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.
