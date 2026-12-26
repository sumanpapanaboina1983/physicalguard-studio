# PG-11.2 · data and ownership

**Write boundary** — Store canonical serialized body and digest with issuance. Authorize each export and remove secrets from the model before issuance. Include simulationOnly in all formats.

**Invariant** — Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable.

| Direction | Typed attributes |
| --- | --- |
| Internal input | id (string) |
| Successful result | reviewedScope (string), issuedAt (string), evidenceRefs (ReadonlyArray<string>), restrictions (ReadonlyArray<string>), simulationOnly (boolean) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-11.2/`. Private raw evidence stays outside any public build. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.
