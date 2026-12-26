# PG-24 · Simulation trace replay

**D02 / P0 / F023** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 16 is one valid topological order.

## Outcome and journey
Run repeatable virtual experiments, then reconstruct exactly what occurred. The robotics engineer should be able to verify this result independently.

> Scrub to just before and after latch opening and obtain corresponding state in both renderers.

**Prerequisites** — [PG-20](../../modules/D02-simulation/PG-20-simulator-adapter.md)  
**Direct consumers** — D01-F05, PG-03.2, PG-23.1, RT-01, PG-08.3. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F023-01 — TraceRecorder
Persist ordered events, terminal cutoff and immutable observed frames, index for seek and restore exact run without invoking controller. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F023-01 — Failure semantics
Replay of stopped M-001 ends at cutoff and stays inconclusive without creating new evidence. No hardware transport. Keep physics steps, proposals, observed facts and display rendering separate.

## Architecture, data and integration
- Primary ownership under `packages/simulation`. Add or adapt `TraceRecorder` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `append(runId,seq,timeMs,event) → cursor`. No new network endpoint is implied by an internal signature.
- Bind runId, seq, timeMs, event to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Advance virtual time independently of refresh rate. Label the actual execution source, bound worker lifetime and ignore frames after cancellation.

## Existing interface and change surface
S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for PG-24
**Setup and action** — Cut an M-001 recording before delivery. Seek beyond its final frame five times, then return to frame zero.

**Independent check** — Clamp to the cutoff. Show inconclusive in the timeline and result strip. Assert zero execution calls and unchanged evidence count throughout.

Use this as a proposed fixture for TS-F023-01 and TS-F023-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/PG-24.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F023-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F023-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F023-01 — Expected outcome
Verifies: FR-F023-01

With the prerequisites satisfied in a fresh scope, exercise `TraceRecorder`. Scrub to just before and after latch opening and obtain corresponding state in both renderers.

### AC-F023-02 — Negative case
Verifies: BR-F023-01

Vary only the failure condition. Replay of stopped M-001 ends at cutoff and stays inconclusive without creating new evidence. Preserve the last valid state and surface a specific reason.

### TS-F023-01 — Unit and contract
Covers: AC-F023-01, AC-F023-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Read stored terminal sequence, count controller calls during replay and compare evidence counts. Do not use the implementation to calculate the expected value.

### TS-F023-02 — Integration and end to end
Covers: AC-F023-01, AC-F023-02

Drive lab through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Read stored terminal sequence, count controller calls during replay and compare evidence counts. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/PG-24/` using [verification template](../../templates/verification-report-template.md). Applicable standards include SIMULATION_ENGINEERING_STANDARD, PERFORMANCE_AND_COST_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-24](../../../references/v1.3/modules/M05_virtual_physical_ai_laboratory.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** trace(runId) -> ordered events with step, IDs, state, policy decision and source; bound trace length.

**Acceptance criteria (planned).** Replay shows actual restricted asset interaction and denied proposal; reordered/duplicate/oversize events rejected or quarantined; replay cannot mutate evidence.

**Full product extension.** Large telemetry streaming and external recording import.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/PG-24.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](PG-24-simulation-trace-replay/README.md), [acceptance and tests](PG-24-simulation-trace-replay/acceptance-criteria.md) and [Claude Code prompt](PG-24-simulation-trace-replay/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
