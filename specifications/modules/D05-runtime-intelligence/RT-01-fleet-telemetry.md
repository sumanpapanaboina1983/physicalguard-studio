# RT-01 · Fleet telemetry

**D05 / Runtime extension / F041** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 65 is one valid topological order.

## Outcome and journey
Investigate simulated drift and connect operator decisions to follow-up evidence. The fleet operator should be able to verify this result independently.

> Interleaved Relay and Atlas samples populate separate inspectors.

**Prerequisites** — [PG-24](../../modules/D02-simulation/PG-24-simulation-trace-replay.md), [D01-F04](../../modules/D01-studio/D01-F04-fleet-map-inspector.md)  
**Direct consumers** — RT-02, RT-08. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F041-01 — TelemetryReducer
Normalize metres and simulation clock, partition by run and robot, deduplicate and expose gaps and source age. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F041-01 — Failure semantics
Out-of-order or stale packets cannot rewind current state. Reconnect obtains a fresh snapshot. Time, robot, scope and command identity must match. This runtime is a bounded simulation only.

## Architecture, data and integration
- Primary ownership under `packages/runtime`. Add or adapt `TelemetryReducer` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `ingest(machineId,runId,seq,timeMs,pose,speed) → latest`. No new network endpoint is implied by an internal signature.
- Bind machineId, runId, seq, timeMs, pose, speed to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Correlate episode, run, robot, proposal and command IDs. Missing samples remain unknown. Acknowledgment is distinct from observed motion.

## Existing interface and change surface
S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for RT-01
**Setup and action** — Deliver Atlas samples 10, 12, 11, 12 with interleaved Relay sample 3. Reconnect with a new stream epoch.

**Independent check** — Latest Atlas stays 12 before reconnection. Gap requires reconciliation. Relay remains 3. Require a fresh snapshot before trusting the new epoch.

Use this as a proposed fixture for TS-F041-01 and TS-F041-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/RT-01.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F041-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F041-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F041-01 — Expected outcome
Verifies: FR-F041-01

With the prerequisites satisfied in a fresh scope, exercise `TelemetryReducer`. Interleaved Relay and Atlas samples populate separate inspectors.

### AC-F041-02 — Negative case
Verifies: BR-F041-01

Vary only the failure condition. Out-of-order or stale packets cannot rewind current state. Reconnect obtains a fresh snapshot. Preserve the last valid state and surface a specific reason.

### TS-F041-01 — Unit and contract
Covers: AC-F041-01, AC-F041-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Compare reduced positions with per-robot source streams including duplicates. Do not use the implementation to calculate the expected value.

### TS-F041-02 — Integration and end to end
Covers: AC-F041-01, AC-F041-02

Drive map through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Compare reduced positions with per-robot source streams including duplicates. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/RT-01/` using [verification template](../../templates/verification-report-template.md). Applicable standards include SIMULATION_ENGINEERING_STANDARD, OBSERVABILITY_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Runtime expansion associated with [PG-12](../../../references/v1.3/modules/M08_enterprise_studio_and_product_experience.md). Apply only the relevant slice here. Record any conflict with the current owner decision.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/RT-01.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](RT-01-fleet-telemetry/README.md), [acceptance and tests](RT-01-fleet-telemetry/acceptance-criteria.md) and [Claude Code prompt](RT-01-fleet-telemetry/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
