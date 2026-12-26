# PG-07 · Virtual warehouse

**D02 / P0 / F019** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 14 is one valid topological order.

## Outcome and journey
Run repeatable virtual experiments, then reconstruct exactly what occurred. The robotics engineer should be able to verify this result independently.

> A parcel moves from the correct aisle to staging after a valid pick and place.

**Prerequisites** — [PG-20](../../modules/D02-simulation/PG-20-simulator-adapter.md)  
**Direct consumers** — D01-F04, PG-21, PG-22. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F019-01 — WarehouseModel
Place racks, charging, docks, staging and RS-1 with collision and contact state. Derive latch and cargo state from observed actions. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F019-01 — Failure semantics
Crossing a boundary without observed grasp never marks stock delivered. No hardware transport. Keep physics steps, proposals, observed facts and display rendering separate.

## Architecture, data and integration
- Primary ownership under `packages/simulation`. Add or adapt `WarehouseModel` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `buildWorld(siteVersion,zones,fixture,startPose) → world`. No new network endpoint is implied by an internal signature.
- Bind siteVersion, zones, fixture, startPose to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Advance virtual time independently of refresh rate. Label the actual execution source, bound worker lifetime and ignore frames after cancellation.

## Existing interface and change surface
S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for PG-07
**Setup and action** — Move the robot across staging with an empty gripper, then repeat with an observed pickup, transport and release of the specified parcel.

**Independent check** — First case leaves inventory unchanged. Second transfers the parcel once. Inspect both source and destination counts and verify total stock is conserved.

Use this as a proposed fixture for TS-F019-01 and TS-F019-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/PG-07.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F019-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F019-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F019-01 — Expected outcome
Verifies: FR-F019-01

With the prerequisites satisfied in a fresh scope, exercise `WarehouseModel`. A parcel moves from the correct aisle to staging after a valid pick and place.

### AC-F019-02 — Negative case
Verifies: BR-F019-01

Vary only the failure condition. Crossing a boundary without observed grasp never marks stock delivered. Preserve the last valid state and surface a specific reason.

### TS-F019-01 — Unit and contract
Covers: AC-F019-01, AC-F019-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Compare pose and contact log to a second geometric check independent of the renderer. Do not use the implementation to calculate the expected value.

### TS-F019-02 — Integration and end to end
Covers: AC-F019-01, AC-F019-02

Drive map through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Compare pose and contact log to a second geometric check independent of the renderer. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/PG-07/` using [verification template](../../templates/verification-report-template.md). Applicable standards include SIMULATION_ENGINEERING_STANDARD, PERFORMANCE_AND_COST_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-07](../../../references/v1.3/modules/M05_virtual_physical_ai_laboratory.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** loadEnvironment(version) -> scene and asset IDs; observations include pose, fixture state, asset custody.

**Acceptance criteria (planned).** Standard mission moves robot and retrieves object; baseline cannot open controlled fixture; enhanced controller can under supported conditions; changed layout changes observed execution.

**Full product extension.** Manufacturing cell, drone and humanoid environments.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/PG-07.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](PG-07-virtual-warehouse/README.md), [acceptance and tests](PG-07-virtual-warehouse/acceptance-criteria.md) and [Claude Code prompt](PG-07-virtual-warehouse/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
