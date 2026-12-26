# D05 Runtime Intelligence

**Owner in the journey** — Fleet operator. Investigate simulated drift and connect operator decisions to follow-up evidence.

## Contract and boundary
Time, robot, scope and command identity must match. This runtime is a bounded simulation only. Work primarily under `packages/runtime`. Shared schemas live under packages/contracts. Consult [service boundaries](../../integration-contracts.md) and the [implementation order](../../implementation-roadmap.md) before starting. File order expresses ownership, not execution sequence.

| Feature | Priority | Component | Depends on |
|---|---|---|---|
| [RT-01](../../modules/D05-runtime-intelligence/RT-01-fleet-telemetry.md) | Runtime extension | TelemetryReducer | PG-24, D01-F04 |
| [RT-02](../../modules/D05-runtime-intelligence/RT-02-behavior-monitoring.md) | Runtime extension | RouteMonitor | RT-01 |
| [RT-03](../../modules/D05-runtime-intelligence/RT-03-anomaly-detection.md) | Runtime extension | DeviationDetector | RT-02 |
| [RT-04](../../modules/D05-runtime-intelligence/RT-04-intervention-management.md) | Runtime extension | ProposalReview | RT-03 |
| [RT-05](../../modules/D05-runtime-intelligence/RT-05-governed-command-gateway.md) | Runtime extension | CommandGateway | RT-04, PG-23.2 |
| [RT-06](../../modules/D05-runtime-intelligence/RT-06-incident-management.md) | Runtime extension | IncidentTimeline | RT-05 |
| [RT-07](../../modules/D05-runtime-intelligence/RT-07-assurance-feedback.md) | Runtime extension | IncidentImpact | RT-06, PG-09.2, PG-06.2 |
| [RT-08](../../modules/D05-runtime-intelligence/RT-08-ros2-rmf-integration.md) | Later | RecordedFleetBridge | RT-01 |
| [RT-09](../../modules/D05-runtime-intelligence/RT-09-automatic-intervention.md) | Later | SimulatedPauseRule | RT-07 |

## Integration exit
- RT-01 · Interleaved Relay and Atlas samples populate separate inspectors.
- RT-02 · A point two metres perpendicular to a lane produces a two metre offset.
- RT-03 · Offsets 1.49, 1.50, 1.51 and 1.60 create one finding at 1.51.
- RT-04 · Approve pause and verify reviewer identity and proposal timestamp before dispatch.
- RT-05 · One approved simulated pause produces one send and a matching acknowledgment.
- RT-06 · Recovery closes the operational episode with a pending verification task.
- RT-07 · A matching post-recovery M-001 trace resolves the route check while the finding remains in history.
- RT-08 · A known recorded pose renders in the correct warehouse lane with recording provenance.
- RT-09 · A matching enabled synthetic case requests exactly one governed virtual pause.

Collect per-feature verification and replay the negative cases in a clean scope. Report deferred optional items separately. A passing module cannot override a failed cross-module release gate.

## v2 implementation guides

| Feature | Primary target | Decision examples |
| --- | --- | --- |
| [RT-01](../../modules/D05-runtime-intelligence/RT-01-fleet-telemetry/README.md) | packages/runtime/TelemetryReducer.ts | 5 |
| [RT-02](../../modules/D05-runtime-intelligence/RT-02-behavior-monitoring/README.md) | packages/runtime/RouteMonitor.ts | 5 |
| [RT-03](../../modules/D05-runtime-intelligence/RT-03-anomaly-detection/README.md) | packages/runtime/DeviationDetector.ts | 5 |
| [RT-04](../../modules/D05-runtime-intelligence/RT-04-intervention-management/README.md) | packages/runtime/ProposalReview.ts | 4 |
| [RT-05](../../modules/D05-runtime-intelligence/RT-05-governed-command-gateway/README.md) | packages/runtime/CommandGateway.ts | 4 |
| [RT-06](../../modules/D05-runtime-intelligence/RT-06-incident-management/README.md) | packages/runtime/IncidentTimeline.ts | 4 |
| [RT-07](../../modules/D05-runtime-intelligence/RT-07-assurance-feedback/README.md) | packages/runtime/IncidentImpact.ts | 5 |
| [RT-08](../../modules/D05-runtime-intelligence/RT-08-ros2-rmf-integration/README.md) | packages/runtime/RecordedFleetBridge.ts | 4 |
| [RT-09](../../modules/D05-runtime-intelligence/RT-09-automatic-intervention/README.md) | packages/runtime/SimulatedPauseRule.ts | 5 |
