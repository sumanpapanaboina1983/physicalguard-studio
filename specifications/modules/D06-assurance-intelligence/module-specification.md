# D06 Assurance Intelligence

**Owner in the journey** — Assurance engineer. Explain precisely how a changed dependency affects old evidence and current authorizations.

## Contract and boundary
Unknown dependency coverage requires full revalidation or hold. Preserve historical assessments. Work primarily under `packages/assurance`. Shared schemas live under packages/contracts. Consult [service boundaries](../../integration-contracts.md) and the [implementation order](../../implementation-roadmap.md) before starting. File order expresses ownership, not execution sequence.

| Feature | Priority | Component | Depends on |
|---|---|---|---|
| [PG-05.1](../../modules/D06-assurance-intelligence/PG-05.1-assurance-knowledge-graph.md) | P0 | DependencyGraph | D00-F06 |
| [PG-05.2](../../modules/D06-assurance-intelligence/PG-05.2-assumption-registry.md) | P0 | AssumptionEditor | PG-05.1 |
| [PG-06.1](../../modules/D06-assurance-intelligence/PG-06.1-change-impact-analysis.md) | P0 | ImpactWalker | PG-05.2, PG-03.3, PG-03.4 |
| [PG-06.2](../../modules/D06-assurance-intelligence/PG-06.2-evidence-invalidation.md) | P0 | DispositionIndex | PG-06.1, PG-06.4 |
| [PG-06.3](../../modules/D06-assurance-intelligence/PG-06.3-incremental-assurance.md) | P0 | IncrementalResolver | PG-06.2 |
| [PG-06.4](../../modules/D06-assurance-intelligence/PG-06.4-evidence-applicability.md) | P0 | ApplicabilityChecker | PG-05.2 |

## Integration exit
- PG-05.1 · Selecting controller shows the complete chain to a release with source IDs.
- PG-05.2 · AS-04 shows bounded v1 observations and a v2 contradiction after discovery.
- PG-06.1 · Controller change reaches AS-04 and RT-2 while an independent camera check remains unchanged.
- PG-06.2 · EV-101 depends on controller and goes stale for v2, while matching camera-only EV-104 can transfer.
- PG-06.3 · Unrelated edits retain proven inputs and produce the same gate requirements as cold recomputation.
- PG-06.4 · A camera test with equal required inputs applies after an unrelated controller change.

Collect per-feature verification and replay the negative cases in a clean scope. Report deferred optional items separately. A passing module cannot override a failed cross-module release gate.

## v2 implementation guides

| Feature | Primary target | Decision examples |
| --- | --- | --- |
| [PG-05.1](../../modules/D06-assurance-intelligence/PG-05.1-assurance-knowledge-graph/README.md) | packages/assurance/DependencyGraph.ts | 4 |
| [PG-05.2](../../modules/D06-assurance-intelligence/PG-05.2-assumption-registry/README.md) | packages/assurance/AssumptionEditor.ts | 4 |
| [PG-06.1](../../modules/D06-assurance-intelligence/PG-06.1-change-impact-analysis/README.md) | packages/assurance/ImpactWalker.ts | 4 |
| [PG-06.2](../../modules/D06-assurance-intelligence/PG-06.2-evidence-invalidation/README.md) | packages/assurance/DispositionIndex.ts | 4 |
| [PG-06.3](../../modules/D06-assurance-intelligence/PG-06.3-incremental-assurance/README.md) | packages/assurance/IncrementalResolver.ts | 4 |
| [PG-06.4](../../modules/D06-assurance-intelligence/PG-06.4-evidence-applicability/README.md) | packages/assurance/ApplicabilityChecker.ts | 4 |
