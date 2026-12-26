# D01-F07 · Command center

**D01 / P0 / F016** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 52 is one valid topological order.

## Outcome and journey
Keep the existing visually rich Studio usable across guided and independent journeys. The studio user should be able to verify this result independently.

> A held candidate increases held count while fleet count stays two.

**Prerequisites** — [D01-F04](../../modules/D01-studio/D01-F04-fleet-map-inspector.md), [D08-F07](../../modules/D08-evidence-authorization/D08-F07-audit-history.md)  
**Direct consumers** — D01-F08, PG-17.4. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F016-01 — StatusOverview
Aggregate per-machine operational, review, stale and pending counts, use links into evidence and audit for underlying rows. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F016-01 — Failure semantics
Outdated refresh or reset cannot repopulate stale counts. Preserve the original navigation, semantic controls, visual tokens and reversible user navigation.

## Architecture, data and integration
- Primary ownership under `apps/studio`. Add or adapt `StatusOverview` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `loadOverview(scope,asOf,filter) → counts,alerts`. No new network endpoint is implied by an internal signature.
- Bind scope, asOf, filter to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Keep derived data outside component state. Abort stale requests on selection change. Restore focus and prior selection after leaving a drawer.

## Existing interface and change surface
S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for D01-F07
**Setup and action** — Start with two active identities. Fork Atlas twice in disposable scopes and deliver an older summary after the current one.

**Independent check** — Count identities once per workspace. Cross-check held configurations from the scoped assessment list and suppress stale summary updates.

Use this as a proposed fixture for TS-F016-01 and TS-F016-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/D01-F07.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F016-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F016-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F016-01 — Expected outcome
Verifies: FR-F016-01

With the prerequisites satisfied in a fresh scope, exercise `StatusOverview`. A held candidate increases held count while fleet count stays two.

### AC-F016-02 — Negative case
Verifies: BR-F016-01

Vary only the failure condition. Outdated refresh or reset cannot repopulate stale counts. Preserve the last valid state and surface a specific reason.

### TS-F016-01 — Unit and contract
Covers: AC-F016-01, AC-F016-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Reconcile filtered cards with scoped record counts at the same revision. Do not use the implementation to calculate the expected value.

### TS-F016-02 — Integration and end to end
Covers: AC-F016-01, AC-F016-02

Drive map through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Reconcile filtered cards with scoped record counts at the same revision. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/D01-F07/` using [verification template](../../templates/verification-report-template.md). Applicable standards include UI_UX_DESIGN_STANDARD, VISUALIZATION_STANDARD, ACCESSIBILITY_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-12](../../../references/v1.3/modules/M08_enterprise_studio_and_product_experience.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** getSummary(scope) -> derived counts; getAudit(filter) -> ordered events; mutation + audit atomic where relevant.

**Acceptance criteria (planned).** Fork and hold changes counts; approval or expiry updates status; audit shows actor, old/new IDs and reason; no cross-session records.

**PG-12.A — Assumption and remediation visibility (P0/P1).** Components: AssumptionExplorer, ImpactReasonPanel, EvidenceDispositionView (P0), RemediationMatrixView (P1). Acceptance: click path from candidate to changed assumption, evidence and required test; show reusable/unknown reason and baseline/candidate status separately; optional matrix links each result to its run and never implies authorization.

**Full product extension.** Operational analytics, reports, enterprise retention and alerts.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/D01-F07.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](D01-F07-command-center/README.md), [acceptance and tests](D01-F07-command-center/acceptance-criteria.md) and [Claude Code prompt](D01-F07-command-center/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
