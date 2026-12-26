# PG-13.1 · data and ownership

**Write boundary** — Store a redacted model receipt separately from the assessment. One source is available in this fixture. Limit answer context and expire cached content on scope changes.

**Invariant** — A model may explain or propose. Deterministic services retain all authority. Explicitly identify recordings and non-AI fallback.

| Direction | Typed attributes |
| --- | --- |
| Internal input | question (string), scope (string), recordRefs (ReadonlyArray<string>) |
| Successful result | answer (string), citations (ReadonlyArray<string>), unknowns (ReadonlyArray<string>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-13.1/`. Private raw evidence stays outside any public build. Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client.
