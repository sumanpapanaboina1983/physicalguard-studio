# D02 Simulation

**Owner in the journey** — Robotics engineer. Run repeatable virtual experiments, then reconstruct exactly what occurred.


Start from specifications/modules/D02-simulation/module-specification.md. Proposed components, no production implementation yet.
- SimulatorPort · open(snapshot,seed,stepMs) → reset,advance,observe,dispose
- WarehouseModel · buildWorld(siteVersion,zones,fixture,startPose) → world
- ControllerRegistry · propose(observation,controllerRef,seed) → action
- SnapshotBuilder · POST /snapshots {baseId,mission,site,zonePatch,seed} → diff,id
- ExperimentCoordinator · POST /runs {snapshotId,scenarioId,seed,label} → runId,state
- TraceRecorder · append(runId,seq,timeMs,event) → cursor
- WorkerBudget · lease(workspace,run,deadline,byteLimit) → leaseId
- PackLoader · importPack(version,scenarios,assets,license) → packRef
