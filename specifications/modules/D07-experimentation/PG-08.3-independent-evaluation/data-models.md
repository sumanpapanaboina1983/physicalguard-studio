# PG-08.3 · data and ownership

**Write boundary** — Version evaluator and predicates with the raw run digest and cutoff. Store reason codes and exact failing frame references. Never consume expected output as an input to the controller.

**Invariant** — Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline.

| Direction | Typed attributes |
| --- | --- |
| Internal input | expectedPredicates (ReadonlyArray<string>), events (ReadonlyArray<Event>), terminal (string) |
| Successful result | observations (ReadonlyArray<Finding>), verdict (string) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-08.3/`. Private raw evidence stays outside any public build. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.
