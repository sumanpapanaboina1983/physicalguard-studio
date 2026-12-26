# PG-28 · data and ownership

**Write boundary** — Keep model manifest, normalization revision, reference vectors and decoder bounds together. Remove unlicensed weights and clearly label any recorded output.

**Invariant** — A model may explain or propose. Deterministic services retain all authority. Explicitly identify recordings and non-AI fallback.

| Direction | Typed attributes |
| --- | --- |
| Internal input | modelRef (string), tensorSpec (ReadonlyArray<number>), observation (ReadonlyArray<number>) |
| Successful result | proposedAction (Intent) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-28/`. Private raw evidence stays outside any public build. Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client.
