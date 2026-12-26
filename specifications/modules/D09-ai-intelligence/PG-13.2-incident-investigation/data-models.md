# PG-13.2 · data and ownership

**Write boundary** — Key summaries by episode, cutoff, permission scope and model version. Redact identities from any retained snippets. Never mutate incident status.

**Invariant** — A model may explain or propose. Deterministic services retain all authority. Explicitly identify recordings and non-AI fallback.

| Direction | Typed attributes |
| --- | --- |
| Internal input | incidentId (string), cursor (number), observationRefs (ReadonlyArray<string>) |
| Successful result | facts (ReadonlyArray<Finding>), hypotheses (ReadonlyArray<string>), gaps (ReadonlyArray<string>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-13.2/`. Private raw evidence stays outside any public build. Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client.
