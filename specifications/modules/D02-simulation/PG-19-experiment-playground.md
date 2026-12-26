# PG-19 · Experiment playground

**D02 / P0 / F022** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 35 is one valid topological order.

## Outcome and journey
Run repeatable virtual experiments, then reconstruct exactly what occurred. The robotics engineer should be able to verify this result independently.

> Run v1 and v2 on M-002 with matching seeds and preserve separate observations and outcomes.

**Prerequisites** — [PG-21](../../modules/D02-simulation/PG-21-robot-controllers.md), [PG-22](../../modules/D02-simulation/PG-22-mission-environment-editor.md), [D02-F07](../../modules/D02-simulation/D02-F07-resource-management.md), [PG-23.2](../../modules/D04-operational-governance/PG-23.2-enforcement-mode.md)  
**Direct consumers** — PG-08.2. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F022-01 — ExperimentCoordinator
Use the four presets and independent setup, freeze inputs on start, stream progress and permit pause, resume, cancel and repeat. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F022-01 — Failure semantics
Editing a completed branch forks a new run. Cancelled work cannot resume through a late callback. No hardware transport. Keep physics steps, proposals, observed facts and display rendering separate.

## Architecture, data and integration
- Primary ownership under `packages/simulation`. Add or adapt `ExperimentCoordinator` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed HTTP operation — `POST /runs {snapshotId,scenarioId,seed,label} → runId,state`. No new network endpoint is implied by an internal signature.
- Bind snapshotId, scenarioId, seed, label to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Advance virtual time independently of refresh rate. Label the actual execution source, bound worker lifetime and ignore frames after cancellation.

## Existing interface and change surface
S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for PG-19
**Setup and action** — Run two M-002 branches from seed 17. Cancel the candidate as its final observation is queued. Let baseline finish.

**Independent check** — Baseline retains its own terminal status. Candidate stays cancelled. A rerun has a fresh ID and the delayed sample cannot contribute evidence.

Use this as a proposed fixture for TS-F022-01 and TS-F022-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/PG-19.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F022-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F022-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F022-01 — Expected outcome
Verifies: FR-F022-01

With the prerequisites satisfied in a fresh scope, exercise `ExperimentCoordinator`. Run v1 and v2 on M-002 with matching seeds and preserve separate observations and outcomes.

### AC-F022-02 — Negative case
Verifies: BR-F022-01

Vary only the failure condition. Editing a completed branch forks a new run. Cancelled work cannot resume through a late callback. Preserve the last valid state and surface a specific reason.

### TS-F022-01 — Unit and contract
Covers: AC-F022-01, AC-F022-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Inspect both run snapshots and verify original evidence remains unchanged. Do not use the implementation to calculate the expected value.

### TS-F022-02 — Integration and end to end
Covers: AC-F022-01, AC-F022-02

Drive lab through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Inspect both run snapshots and verify original evidence remains unchanged. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/PG-19/` using [verification template](../../templates/verification-report-template.md). Applicable standards include SIMULATION_ENGINEERING_STANDARD, PERFORMANCE_AND_COST_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-19](../../../references/v1.3/modules/M05_virtual_physical_ai_laboratory.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** startExperiment(snapshotId,scenarioId,seed,mode) -> runId; outcome from run events.

**Acceptance criteria (planned).** Judge changes two inputs without source edits and obtains recomputed outcomes; reload saved run; cancel/reset isolated state.

**Full product extension.** Rich experiment workbench and reusable templates.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/PG-19.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](PG-19-experiment-playground/README.md), [acceptance and tests](PG-19-experiment-playground/acceptance-criteria.md) and [Claude Code prompt](PG-19-experiment-playground/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
