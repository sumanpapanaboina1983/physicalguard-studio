# PG-08.2 · data and ownership

**Write boundary** — Store suite header, job attempts and terminal trace references separately. Retry creates a new attempt and never silently replaces accepted evidence.

**Invariant** — Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline.

| Direction | Typed attributes |
| --- | --- |
| Internal input | snapshotId (string), scenarioIds (ReadonlyArray<string>), seed (number) |
| Successful result | suiteId (string) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/PG-08.2/`. Private raw evidence stays outside any public build. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.
