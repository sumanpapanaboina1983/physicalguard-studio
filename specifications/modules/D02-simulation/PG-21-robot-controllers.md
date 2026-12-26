# PG-21 · Robot controllers

**D02 / P0 / F020** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 21 is one valid topological order.

## Outcome and journey
Run repeatable virtual experiments, then reconstruct exactly what occurred. The robotics engineer should be able to verify this result independently.

> Under matched conditions the controllers produce distinguishable proposed action sequences at RS-1.

**Prerequisites** — [PG-07](../../modules/D02-simulation/PG-07-virtual-warehouse.md), [PG-02.2](../../modules/D03-machine-intelligence/PG-02.2-physical-ai-bom.md)  
**Direct consumers** — PG-19, PG-27, PG-28. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F020-01 — ControllerRegistry
Register versioned v1 and v2 adapters, common action vocabulary, observation bounds and controller provenance. Add coordinated arm/base attempt for v2. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F020-01 — Failure semantics
Unsupported actions or stale observation produce no execution and a reason. No hardware transport. Keep physics steps, proposals, observed facts and display rendering separate.

## Architecture, data and integration
- Primary ownership under `packages/simulation`. Add or adapt `ControllerRegistry` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `propose(observation,controllerRef,seed) → action`. No new network endpoint is implied by an internal signature.
- Bind observation, controllerRef, seed to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Advance virtual time independently of refresh rate. Label the actual execution source, bound worker lifetime and ignore frames after cancellation.

## Existing interface and change surface
S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for PG-21
**Setup and action** — Start both versions one step before RS-1 under the same seed. Record proposals before enforcement, then invalidate the last sensor timestamp.

**Independent check** — Expose differing controller behavior without changing policy. An invalid sensor input must yield a diagnostic without a simulated action.

Use this as a proposed fixture for TS-F020-01 and TS-F020-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/PG-21.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F020-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F020-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F020-01 — Expected outcome
Verifies: FR-F020-01

With the prerequisites satisfied in a fresh scope, exercise `ControllerRegistry`. Under matched conditions the controllers produce distinguishable proposed action sequences at RS-1.

### AC-F020-02 — Negative case
Verifies: BR-F020-01

Vary only the failure condition. Unsupported actions or stale observation produce no execution and a reason. Preserve the last valid state and surface a specific reason.

### TS-F020-01 — Unit and contract
Covers: AC-F020-01, AC-F020-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Compare proposals to declared action schema without reading final controller success. Do not use the implementation to calculate the expected value.

### TS-F020-02 — Integration and end to end
Covers: AC-F020-01, AC-F020-02

Drive lab through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Compare proposals to declared action schema without reading final controller success. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/PG-21/` using [verification template](../../templates/verification-report-template.md). Applicable standards include SIMULATION_ENGINEERING_STANDARD, PERFORMANCE_AND_COST_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-21](../../../references/v1.3/modules/M05_virtual_physical_ai_laboratory.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** propose(mission,observation) -> action or terminal reason; no unrestricted execution.

**Acceptance criteria (planned).** Same seed/config produces repeatable deterministic traces; v1 cannot perform enhanced manipulation; v2 can; swapping controller requires no renderer changes.

**PG-21.A — Controller provenance (P0).** Components: ControllerDescriptor, ExecutionSourceTag, ActionBoundary. Expose controller ID/version, source deterministic/live/replay, artifact hash, supported actions and observation contract. Acceptance: deterministic fixture cannot be labeled live AI; invalid action rejected; controller replaceable through port. P1-T selects PG-27 OR PG-28.

**Full product extension.** Learned and agentic controller adapters.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/PG-21.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](PG-21-robot-controllers/README.md), [acceptance and tests](PG-21-robot-controllers/acceptance-criteria.md) and [Claude Code prompt](PG-21-robot-controllers/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
