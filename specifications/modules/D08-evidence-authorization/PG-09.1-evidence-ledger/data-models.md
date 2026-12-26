# PG-09.1 · data and ownership

**Write boundary** — Use append-only storage, a unique evaluation key and transactionally linked audit record. Keep global result separate from per-target applicability.

**Invariant** — Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable.

| Direction | Typed attributes |
| --- | --- |
| Internal input | runId (string), scopeRef (string), traceRef (string), predicateVersion (string), observations (ReadonlyArray<Finding>) |
| Successful result | evidenceId (string), digest (string) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-09.1/`. Private raw evidence stays outside any public build. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.
