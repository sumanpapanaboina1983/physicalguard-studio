# PG-29 · data and ownership

**Write boundary** — Bind a report to both snapshot references and objective version. Store original units, sample counts and confidence notes. Do not overwrite earlier comparisons.

**Invariant** — Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline.

| Direction | Typed attributes |
| --- | --- |
| Internal input | snapshotRefs (ReadonlyArray<string>), coverage (ReadonlyArray<Suite>), goals (ReadonlyArray<string>) |
| Successful result | eligibleSet (ReadonlyArray<string>), reasons (ReadonlyArray<Reason>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/benchmarks/<revision>/PG-29/`. Private raw evidence stays outside any public build. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.
