# D02 Simulation

**Owner in the journey** — Robotics engineer. Run repeatable virtual experiments, then reconstruct exactly what occurred.

## Contract and boundary
No hardware transport. Keep physics steps, proposals, observed facts and display rendering separate. Work primarily under `packages/simulation`. Shared schemas live under packages/contracts. Consult [service boundaries](../../integration-contracts.md) and the [implementation order](../../implementation-roadmap.md) before starting. File order expresses ownership, not execution sequence.

| Feature | Priority | Component | Depends on |
|---|---|---|---|
| [PG-20](../../modules/D02-simulation/PG-20-simulator-adapter.md) | P0 | SimulatorPort | D00-F06 |
| [PG-07](../../modules/D02-simulation/PG-07-virtual-warehouse.md) | P0 | WarehouseModel | PG-20 |
| [PG-21](../../modules/D02-simulation/PG-21-robot-controllers.md) | P0 | ControllerRegistry | PG-07, PG-02.2 |
| [PG-22](../../modules/D02-simulation/PG-22-mission-environment-editor.md) | P0 | SnapshotBuilder | PG-07, PG-02.3 |
| [PG-19](../../modules/D02-simulation/PG-19-experiment-playground.md) | P0 | ExperimentCoordinator | PG-21, PG-22, D02-F07, PG-23.2 |
| [PG-24](../../modules/D02-simulation/PG-24-simulation-trace-replay.md) | P0 | TraceRecorder | PG-20 |
| [D02-F07](../../modules/D02-simulation/D02-F07-resource-management.md) | P0 | WorkerBudget | PG-20 |
| [PG-15](../../modules/D02-simulation/PG-15-additional-scenario-packs.md) | P1 | PackLoader | PG-08.1, PG-22 |

## Integration exit
- PG-20 · Two same-seed runs yield identical categorical events and poses within recorded tolerance.
- PG-07 · A parcel moves from the correct aisle to staging after a valid pick and place.
- PG-21 · Under matched conditions the controllers produce distinguishable proposed action sequences at RS-1.
- PG-22 · Editing Warehouse A to B creates a new identifier while the original plan remains retrievable.
- PG-19 · Run v1 and v2 on M-002 with matching seeds and preserve separate observations and outcomes.
- PG-24 · Scrub to just before and after latch opening and obtain corresponding state in both renderers.
- D02-F07 · Exhaust capacity, cancel one run and admit one waiting run exactly once.
- PG-15 · Selecting the new pack exposes its separate assumptions and coverage.

Collect per-feature verification and replay the negative cases in a clean scope. Report deferred optional items separately. A passing module cannot override a failed cross-module release gate.

## v2 implementation guides

| Feature | Primary target | Decision examples |
| --- | --- | --- |
| [PG-20](../../modules/D02-simulation/PG-20-simulator-adapter/README.md) | packages/simulation/SimulatorPort.ts and a worker bridge served under apps/studio | 4 |
| [PG-07](../../modules/D02-simulation/PG-07-virtual-warehouse/README.md) | packages/simulation/WarehouseModel.ts | 4 |
| [PG-21](../../modules/D02-simulation/PG-21-robot-controllers/README.md) | packages/simulation/ControllerRegistry.ts | 5 |
| [PG-22](../../modules/D02-simulation/PG-22-mission-environment-editor/README.md) | packages/simulation/SnapshotBuilder.ts | 5 |
| [PG-19](../../modules/D02-simulation/PG-19-experiment-playground/README.md) | packages/simulation/ExperimentCoordinator.ts | 5 |
| [PG-24](../../modules/D02-simulation/PG-24-simulation-trace-replay/README.md) | packages/simulation/TraceRecorder.ts | 4 |
| [D02-F07](../../modules/D02-simulation/D02-F07-resource-management/README.md) | packages/simulation/WorkerBudget.ts | 4 |
| [PG-15](../../modules/D02-simulation/PG-15-additional-scenario-packs/README.md) | packages/simulation/PackLoader.ts | 4 |
