# D02-F07 · Resource management

**D02 / P0 / F024** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 18 is one valid topological order.

## Outcome and journey
Run repeatable virtual experiments, then reconstruct exactly what occurred. The robotics engineer should be able to verify this result independently.

> Exhaust capacity, cancel one run and admit one waiting run exactly once.

**Prerequisites** — [PG-20](../../modules/D02-simulation/PG-20-simulator-adapter.md)  
**Direct consumers** — PG-19, PG-26, PG-17.3. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F024-01 — WorkerBudget
Bound active worlds, elapsed time, event bytes and worker queue. Release leases in cleanup after completion, timeout and cancellation. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F024-01 — Failure semantics
Worker crash marks run incomplete and releases its lease, never transfers state to the next run. No hardware transport. Keep physics steps, proposals, observed facts and display rendering separate.

## Architecture, data and integration
- Primary ownership under `packages/simulation`. Add or adapt `WorkerBudget` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `lease(workspace,run,deadline,byteLimit) → leaseId`. No new network endpoint is implied by an internal signature.
- Bind workspace, run, deadline, byteLimit to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Advance virtual time independently of refresh rate. Label the actual execution source, bound worker lifetime and ignore frames after cancellation.

## Existing interface and change surface
S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for D02-F07
**Setup and action** — Use two worker slots. Start A and B, queue C, kill B and deliver its final callback twice.

**Independent check** — C acquires one slot, A keeps its state and peak active count stays at two. Terminating all work returns lease count to zero.

Use this as a proposed fixture for TS-F024-01 and TS-F024-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/D02-F07.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F024-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F024-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F024-01 — Expected outcome
Verifies: FR-F024-01

With the prerequisites satisfied in a fresh scope, exercise `WorkerBudget`. Exhaust capacity, cancel one run and admit one waiting run exactly once.

### AC-F024-02 — Negative case
Verifies: BR-F024-01

Vary only the failure condition. Worker crash marks run incomplete and releases its lease, never transfers state to the next run. Preserve the last valid state and surface a specific reason.

### TS-F024-01 — Unit and contract
Covers: AC-F024-01, AC-F024-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Measure live worker count and retained buffers after repeated resets. Do not use the implementation to calculate the expected value.

### TS-F024-02 — Integration and end to end
Covers: AC-F024-01, AC-F024-02

Drive lab through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Measure live worker count and retained buffers after repeated resets. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/D02-F07/` using [verification template](../../templates/verification-report-template.md). Applicable standards include SIMULATION_ENGINEERING_STANDARD, PERFORMANCE_AND_COST_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-20](../../../references/v1.3/modules/M05_virtual_physical_ai_laboratory.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** reset(snapshot,seed), step(action), observe(), dispose(); typed state and events; report engine/version/fidelity.

**Acceptance criteria (planned).** Deploy supported browser smoke test; collision/boundary and fixture interaction observable if physics engine selected; bounded run and disposal; timeout returns inconclusive.

**PG-20.A — Reuse spike (P0 decision gate).** Components: SimulatorAdapterSpike, LicenseInventory, TraceHookProbe, BrowserSmoke. Evaluate mjswan/MuJoCo WASM on actual Amplify shell for asset loading, trace hooks, browser/worker operation and disposal; verify framework, assets and weights licenses separately. Record selected adapter ADR and measured limits by W0 exit. If unsuitable choose MuJoCo directly, Rapier, or explicitly labeled behavioral fallback. Acceptance: at least one supported engine executes a bounded action with observed state and emits engine/version/fidelity; deployment and fallback decision documented. No claim of high-fidelity physics for behavioral fallback.

**Full product extension.** Isaac Sim, external simulation and hardware-in-loop adapters.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/D02-F07.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](D02-F07-resource-management/README.md), [acceptance and tests](D02-F07-resource-management/acceptance-criteria.md) and [Claude Code prompt](D02-F07-resource-management/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
