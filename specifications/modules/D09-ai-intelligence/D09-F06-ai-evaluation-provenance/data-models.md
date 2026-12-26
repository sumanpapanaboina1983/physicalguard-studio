# D09-F06 · data and ownership

**Write boundary** — Persist redacted append-only receipts linked to feature, scope, run and provider request ID. Remove prompt text and tokens from regular logs.

**Invariant** — A model may explain or propose. Deterministic services retain all authority. Explicitly identify recordings and non-AI fallback.

| Direction | Typed attributes |
| --- | --- |
| Internal input | source (string), version (string), templateRef (string), inputRefs (ReadonlyArray<string>), usage (number), outcome (string) |
| Successful result | provenanceId (string) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/D09-F06/`. Private raw evidence stays outside any public build. Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client.
