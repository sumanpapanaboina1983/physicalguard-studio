# D01-F04 · Fleet map inspector

**D01 / P0 / F013** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 15 is one valid topological order.

## Outcome and journey
Keep the existing visually rich Studio usable across guided and independent journeys. The studio user should be able to verify this result independently.

> Selecting Relay changes route and inspector without changing Atlas mission or counting v2 twice.

**Prerequisites** — [D01-F03](../../modules/D01-studio/D01-F03-simulation-workspace.md), [PG-07](../../modules/D02-simulation/PG-07-virtual-warehouse.md)  
**Direct consumers** — D01-F07, RT-01. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F013-01 — FleetInspector
Connect accessible robot list and map selection, heading, paths, follow, zoom, filter and timeline focus. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F013-01 — Failure semantics
A missing sample displays unknown, never the previous robot value. Preserve the original navigation, semantic controls, visual tokens and reversible user navigation.

## Architecture, data and integration
- Primary ownership under `apps/studio`. Add or adapt `FleetInspector` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `selectRobot(machineId,sequence,route,scope) → inspector`. No new network endpoint is implied by an internal signature.
- Bind machineId, sequence, route, scope to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Keep derived data outside component state. Abort stale requests on selection change. Restore focus and prior selection after leaving a drawer.

## Existing interface and change surface
S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for D01-F04
**Setup and action** — Select Atlas, then Relay. Deliver a delayed Atlas update after Relay becomes active. Remove the latest Relay pose.

**Independent check** — Map selection remains Relay. Inspector displays unavailable position and never copies Atlas values. Reconnecting Relay updates exactly its own marker.

Use this as a proposed fixture for TS-F013-01 and TS-F013-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/D01-F04.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F013-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F013-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F013-01 — Expected outcome
Verifies: FR-F013-01

With the prerequisites satisfied in a fresh scope, exercise `FleetInspector`. Selecting Relay changes route and inspector without changing Atlas mission or counting v2 twice.

### AC-F013-02 — Negative case
Verifies: BR-F013-01

Vary only the failure condition. A missing sample displays unknown, never the previous robot value. Preserve the last valid state and surface a specific reason.

### TS-F013-01 — Unit and contract
Covers: AC-F013-01, AC-F013-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Read selected pose and timestamp against a separate per-robot trace. Do not use the implementation to calculate the expected value.

### TS-F013-02 — Integration and end to end
Covers: AC-F013-01, AC-F013-02

Drive map through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Read selected pose and timestamp against a separate per-robot trace. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/D01-F04/` using [verification template](../../templates/verification-report-template.md). Applicable standards include UI_UX_DESIGN_STANDARD, VISUALIZATION_STANDARD, ACCESSIBILITY_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-12](../../../references/v1.3/modules/M08_enterprise_studio_and_product_experience.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** getSummary(scope) -> derived counts; getAudit(filter) -> ordered events; mutation + audit atomic where relevant.

**Acceptance criteria (planned).** Fork and hold changes counts; approval or expiry updates status; audit shows actor, old/new IDs and reason; no cross-session records.

**PG-12.A — Assumption and remediation visibility (P0/P1).** Components: AssumptionExplorer, ImpactReasonPanel, EvidenceDispositionView (P0), RemediationMatrixView (P1). Acceptance: click path from candidate to changed assumption, evidence and required test; show reusable/unknown reason and baseline/candidate status separately; optional matrix links each result to its run and never implies authorization.

**Full product extension.** Operational analytics, reports, enterprise retention and alerts.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/D01-F04.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](D01-F04-fleet-map-inspector/README.md), [acceptance and tests](D01-F04-fleet-map-inspector/acceptance-criteria.md) and [Claude Code prompt](D01-F04-fleet-map-inspector/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
