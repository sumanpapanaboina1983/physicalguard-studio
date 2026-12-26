# D08-F07 · data and ownership

**Write boundary** — Use unique workspace plus sequence and operation keys. Disallow updates to committed facts and avoid recording raw prompts or authorization tokens.

**Invariant** — Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable.

| Direction | Typed attributes |
| --- | --- |
| Internal input | transaction (string), actor (string), subject (string), kind (string), reason (string), correlationId (string) |
| Successful result | sequence (number) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/D08-F07/`. Private raw evidence stays outside any public build. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.
