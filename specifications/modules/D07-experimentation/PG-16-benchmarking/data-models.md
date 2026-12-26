# PG-16 · data and ownership

**Write boundary** — Keep raw per-case results, snapshot, labels and classifier revision. Persist separate repetitions and elapsed times. Demo numbers must be traceable to actual runs.

**Invariant** — Expected predicates are reviewed independently from execution. A controller label never establishes an observation or a benchmark baseline.

| Direction | Typed attributes |
| --- | --- |
| Internal input | frozenInputs (string), labels (ReadonlyArray<string>), full (Suite), targeted (Suite) |
| Successful result | misses (ReadonlyArray<string>), agreement (boolean) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/benchmarks/<revision>/PG-16/`. Private raw evidence stays outside any public build. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.
