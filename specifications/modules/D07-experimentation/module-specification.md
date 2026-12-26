# D07 Experimentation

**Owner in the journey** — Validation engineer. Evaluate actual observations against independent expectations and quantify selective retesting.

## Contract and boundary
The selector never defines the full reference set or its expected failures. Missing facts stay inconclusive. Work primarily under `packages/experiments`. Shared schemas live under packages/contracts. Consult [service boundaries](../../integration-contracts.md) and the [implementation order](../../implementation-roadmap.md) before starting. File order expresses ownership, not execution sequence.

| Feature | Priority | Component | Depends on |
|---|---|---|---|
| [PG-08.1](../../modules/D07-experimentation/PG-08.1-scenario-registry.md) | P0 | ScenarioCatalog | PG-05.2 |
| [PG-08.2](../../modules/D07-experimentation/PG-08.2-experiment-execution.md) | P0 | SuiteRunner | PG-08.1, PG-19, PG-08.3 |
| [PG-08.3](../../modules/D07-experimentation/PG-08.3-independent-evaluation.md) | P0 | ObservationOracle | PG-24, PG-08.1 |
| [PG-08.4](../../modules/D07-experimentation/PG-08.4-targeted-regression.md) | P0 | TestSelector | PG-06.3, PG-08.2 |
| [PG-16](../../modules/D07-experimentation/PG-16-benchmarking.md) | P0 | BenchmarkHarness | PG-08.4, PG-10.1 |
| [PG-26](../../modules/D07-experimentation/PG-26-parallel-experiments.md) | P1 | BranchPool | PG-08.2, D02-F07 |
| [PG-29](../../modules/D07-experimentation/PG-29-comparative-experiments.md) | P1 | RemediationMatrix | PG-16, PG-10.1 |

## Integration exit
- PG-08.1 · Search AS-04 and retrieve its controlled-access and contradiction cases with test versions.
- PG-08.2 · Complete one behavior case and one governance case with independent trace links.
- PG-08.3 · M-002 v2 observe succeeds but violates policy. Enforced denial with no movement passes RT-2.
- PG-08.4 · AS-04 change selects RT-2 and ordinary-work RT-1 even if only the restricted case changed.
- PG-16 · Identical comparable runs show counts, matched judgments and links to raw case results.
- PG-26 · Two variants start from the same seed and changing one leaves the other intact.
- PG-29 · A slower compliant variant can remain feasible while a faster violating one is excluded.

Collect per-feature verification and replay the negative cases in a clean scope. Report deferred optional items separately. A passing module cannot override a failed cross-module release gate.

## v2 implementation guides

| Feature | Primary target | Decision examples |
| --- | --- | --- |
| [PG-08.1](../../modules/D07-experimentation/PG-08.1-scenario-registry/README.md) | packages/experiments/ScenarioCatalog.ts | 4 |
| [PG-08.2](../../modules/D07-experimentation/PG-08.2-experiment-execution/README.md) | packages/experiments/SuiteRunner.ts | 4 |
| [PG-08.3](../../modules/D07-experimentation/PG-08.3-independent-evaluation/README.md) | packages/experiments/ObservationOracle.ts | 6 |
| [PG-08.4](../../modules/D07-experimentation/PG-08.4-targeted-regression/README.md) | packages/experiments/TestSelector.ts | 4 |
| [PG-16](../../modules/D07-experimentation/PG-16-benchmarking/README.md) | packages/experiments/compare.mjs and a separate BenchmarkHarness caller | 5 |
| [PG-26](../../modules/D07-experimentation/PG-26-parallel-experiments/README.md) | packages/experiments/BranchPool.ts | 4 |
| [PG-29](../../modules/D07-experimentation/PG-29-comparative-experiments/README.md) | packages/experiments/RemediationMatrix.ts | 5 |
