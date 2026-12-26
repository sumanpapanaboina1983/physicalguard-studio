# M05 | Virtual Physical AI laboratory

**Purpose:** Make the judge experience an actual virtual machine and its operational consequences.

**Depends on:** M02,M03; M06 trace contract agreed first

**Proposed screens/routes:** /playground; /playground/run/:id

**Shared components:** Warehouse scene, browser physics adapter, controllers, mission editor, trace recorder, playback

## PG-07 — Virtual warehouse environment (P0)

**Functional definition.** Model mobile manipulator, standard inventory, controlled fixture, zones and task targets. Robot state changes via executed simulation actions; v1 cannot open fixture, v2 can. Render actual observed state, not scripted verdicts.

**Build components.** WarehouseScene, AssetCatalog, WorldState, FixtureMechanism, SceneRenderer.

**Interface / data contract.** loadEnvironment(version) -> scene and asset IDs; observations include pose, fixture state, asset custody.

**Acceptance criteria (planned).** Standard mission moves robot and retrieves object; baseline cannot open controlled fixture; enhanced controller can under supported conditions; changed layout changes observed execution.

**Full product extension.** Manufacturing cell, drone and humanoid environments.

## PG-19 — Interactive experiment playground (P0)

**Functional definition.** Let judge configure candidate, choose mission, site and control mode, run/reset experiment, inspect outcome and link to impact/evidence. Guided and expert use same application services.

**Build components.** PlaygroundPage, ExperimentConfigPanel, RunControls, ResultPanel, ExperimentStateStore.

**Interface / data contract.** startExperiment(snapshotId,scenarioId,seed,mode) -> runId; outcome from run events.

**Acceptance criteria (planned).** Judge changes two inputs without source edits and obtains recomputed outcomes; reload saved run; cancel/reset isolated state.

**Full product extension.** Rich experiment workbench and reusable templates.

## PG-20 — Browser-native physics adapter (P0)

**Functional definition.** Spike MuJoCo WASM and Three.js on Amplify. If infeasible, choose Rapier; last-resort deterministic 2D behavioral fallback must be disclosed. Implement one engine, bounded timestep and resources.

**Build components.** SimulatorPort, MuJoCoAdapter or selected fallback, WorkerBridge, SceneAssetLoader.

**Interface / data contract.** reset(snapshot,seed), step(action), observe(), dispose(); typed state and events; report engine/version/fidelity.

**Acceptance criteria (planned).** Deploy supported browser smoke test; collision/boundary and fixture interaction observable if physics engine selected; bounded run and disposal; timeout returns inconclusive.

**PG-20.A — Reuse spike (P0 decision gate).** Components: SimulatorAdapterSpike, LicenseInventory, TraceHookProbe, BrowserSmoke. Evaluate mjswan/MuJoCo WASM on actual Amplify shell for asset loading, trace hooks, browser/worker operation and disposal; verify framework, assets and weights licenses separately. Record selected adapter ADR and measured limits by W0 exit. If unsuitable choose MuJoCo directly, Rapier, or explicitly labeled behavioral fallback. Acceptance: at least one supported engine executes a bounded action with observed state and emits engine/version/fidelity; deployment and fallback decision documented. No claim of high-fidelity physics for behavioral fallback.

**Full product extension.** Isaac Sim, external simulation and hardware-in-loop adapters.

## PG-21 — Pluggable virtual controllers (P0)

**Functional definition.** Provide two deterministic versioned controllers with different executable skills, using the same bounded action vocabulary. Keep controller logic independent of policy oracle.

**Build components.** ControllerPort, BaselineController, EnhancedController, ActionSchema, ControllerRegistry.

**Interface / data contract.** propose(mission,observation) -> action or terminal reason; no unrestricted execution.

**Acceptance criteria (planned).** Same seed/config produces repeatable deterministic traces; v1 cannot perform enhanced manipulation; v2 can; swapping controller requires no renderer changes.

**PG-21.A — Controller provenance (P0).** Components: ControllerDescriptor, ExecutionSourceTag, ActionBoundary. Expose controller ID/version, source deterministic/live/replay, artifact hash, supported actions and observation contract. Acceptance: deterministic fixture cannot be labeled live AI; invalid action rejected; controller replaceable through port. P1-T selects PG-27 OR PG-28.

**Full product extension.** Learned and agentic controller adapters.

## PG-22 — Mission and environment editor (P0)

**Functional definition.** Expose supported edits: controller version, tool/fixture capability, site, asset permissions, restricted zones, mission target, control mode and evidence expiry via domain services. Reject unsupported configurations.

**Build components.** MissionEditor, EnvironmentEditor, ScopeValidator, SnapshotBuilder.

**Interface / data contract.** buildSnapshot(base,patch) -> immutable snapshotId/hash and validation diagnostics.

**Acceptance criteria (planned).** Modify site or restricted boundary; snapshot diff visible; old snapshot unchanged; invalid coordinates or asset IDs rejected.

**Full product extension.** Scene composer, custom mission packs and imported digital twins.

## PG-24 — Simulation trace and replay (P0)

**Functional definition.** Record monotonic steps, proposals, decisions, execution, observed states and terminal reasons. Replay trace, scrub timeline and inspect observed state without rerunning controller.

**Build components.** TraceRecorder, TraceSchema, ReplayPlayer, Timeline, EventInspector.

**Interface / data contract.** trace(runId) -> ordered events with step, IDs, state, policy decision and source; bound trace length.

**Acceptance criteria (planned).** Replay shows actual restricted asset interaction and denied proposal; reordered/duplicate/oversize events rejected or quarantined; replay cannot mutate evidence.

**Full product extension.** Large telemetry streaming and external recording import.

## Module completion gate

All P0 features above satisfy their acceptance conditions with actual observable outputs, automated verification where appropriate, scoped integration with dependent modules, and documented error paths. P1 work is optional and must not weaken P0. P1-T is a prioritized feasibility-gated P1 alternative, not a second mandatory implementation. Provide test evidence and an integration demo at handoff.

## v1.3 judging and release acceptance

See `../hackathon/05_FEATURE_TRACEABILITY.md` and the release gates in `02_JUDGING_AND_RELEASE.md`. These checks supplement existing feature acceptance criteria.

| Feature | Module | Priority | Criteria | Evidence | Acceptance | Status |
|---|---|---|---|---|---|---|
| PG-07 | M05 | P0 | J02,J04 | Working warehouse | Seeded mission runs from public URL | Planned |
| PG-19 | M05 | P0 | J02,J04 | Editable experiment | Judge changes candidate and runs mission | Planned |
| PG-20 | M05 | P0 | J01,J02 | Browser simulation adapter | Supported browser smoke test and ADR | Planned |
| PG-21 | M05 | P0 | J01,J04 | Controller provenance | Version and deterministic/learned status visible | Planned |
| PG-22 | M05 | P0 | J02,J04 | Mission/site edits | Changed input persists and affects run | Planned |
| PG-24 | M05 | P0 | J02,J03 | Trace replay | Replay labeled and matches recorded events | Planned |
