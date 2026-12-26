# PG-26 · data and ownership

**Write boundary** — Keep a branch-to-lease mapping plus an immutable terminal record. Reconcile callbacks using branch ID and generation. Never retry by overwriting a finished branch.

**Invariant** — Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline.

| Direction | Typed attributes |
| --- | --- |
| Internal input | baseRef (string), patches (ReadonlyArray<Change>), quota (number) |
| Successful result | jobs (ReadonlyArray<string>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-26/`. Private raw evidence stays outside any public build. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.
