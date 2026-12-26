# PG-20 · Simulator adapter

**D02 / P0 / F018** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 12 is one valid topological order.

## Outcome and journey
Run repeatable virtual experiments, then reconstruct exactly what occurred. The robotics engineer should be able to verify this result independently.

> Two same-seed runs yield identical categorical events and poses within recorded tolerance.

**Prerequisites** — [D00-F06](../../modules/D00-foundation/D00-F06-domain-architecture.md)  
**Direct consumers** — D01-F03, PG-07, PG-24, D02-F07. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F018-01 — SimulatorPort
Spike browser MuJoCo in a worker with a small licensed scene, fixed steps, explicit units and cleanup. Compare Rapier if blocked. Record the selected adapter and limits. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F018-01 — Failure semantics
WASM load failure yields a labeled fallback or unavailable state without authoritative evidence. No hardware transport. Keep physics steps, proposals, observed facts and display rendering separate.

## Architecture, data and integration
- Primary ownership under `packages/simulation`. Add or adapt `SimulatorPort` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `open(snapshot,seed,stepMs) → reset,advance,observe,dispose`. No new network endpoint is implied by an internal signature.
- Bind snapshot, seed, stepMs to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Advance virtual time independently of refresh rate. Label the actual execution source, bound worker lifetime and ignore frames after cancellation.

## Existing interface and change surface
S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for PG-20
**Setup and action** — Use seed 17, 20 ms steps and 100 ticks. Run once headless and once with rendering throttled. Then block the worker asset.

**Independent check** — Compare 2 seconds of simulated progression against recorded adapter tolerance. Require the same ordered events, explicit degraded source on failure and no active worker after disposal.

Use this as a proposed fixture for TS-F018-01 and TS-F018-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/PG-20.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F018-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F018-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F018-01 — Expected outcome
Verifies: FR-F018-01

With the prerequisites satisfied in a fresh scope, exercise `SimulatorPort`. Two same-seed runs yield identical categorical events and poses within recorded tolerance.

### AC-F018-02 — Negative case
Verifies: BR-F018-01

Vary only the failure condition. WASM load failure yields a labeled fallback or unavailable state without authoritative evidence. Preserve the last valid state and surface a specific reason.

### TS-F018-01 — Unit and contract
Covers: AC-F018-01, AC-F018-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Compare worker event streams, peak memory and asset loading on Amplify preview. Do not use the implementation to calculate the expected value.

### TS-F018-02 — Integration and end to end
Covers: AC-F018-01, AC-F018-02

Drive lab through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Compare worker event streams, peak memory and asset loading on Amplify preview. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/PG-20/` using [verification template](../../templates/verification-report-template.md). Applicable standards include SIMULATION_ENGINEERING_STANDARD, PERFORMANCE_AND_COST_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-20](../../../references/v1.3/modules/M05_virtual_physical_ai_laboratory.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** reset(snapshot,seed), step(action), observe(), dispose(); typed state and events; report engine/version/fidelity.

**Acceptance criteria (planned).** Deploy supported browser smoke test; collision/boundary and fixture interaction observable if physics engine selected; bounded run and disposal; timeout returns inconclusive.

**PG-20.A — Reuse spike (P0 decision gate).** Components: SimulatorAdapterSpike, LicenseInventory, TraceHookProbe, BrowserSmoke. Evaluate mjswan/MuJoCo WASM on actual Amplify shell for asset loading, trace hooks, browser/worker operation and disposal; verify framework, assets and weights licenses separately. Record selected adapter ADR and measured limits by W0 exit. If unsuitable choose MuJoCo directly, Rapier, or explicitly labeled behavioral fallback. Acceptance: at least one supported engine executes a bounded action with observed state and emits engine/version/fidelity; deployment and fallback decision documented. No claim of high-fidelity physics for behavioral fallback.

**Full product extension.** Isaac Sim, external simulation and hardware-in-loop adapters.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/PG-20.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](PG-20-simulator-adapter/README.md), [acceptance and tests](PG-20-simulator-adapter/acceptance-criteria.md) and [Claude Code prompt](PG-20-simulator-adapter/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
