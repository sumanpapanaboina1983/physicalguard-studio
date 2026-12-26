# D01-F08 · Guided demo

**D01 / P0 / F017** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 56 is one valid topological order.

## Outcome and journey
Keep the existing visually rich Studio usable across guided and independent journeys. The studio user should be able to verify this result independently.

> A signed-out visitor completes upgrade, discovery, remediation, benchmark, review and Warehouse B challenge.

**Prerequisites** — [D01-F05](../../modules/D01-studio/D01-F05-comparative-visualization.md), [D01-F06](../../modules/D01-studio/D01-F06-assurance-graph-visualization.md), [PG-11.3](../../modules/D08-evidence-authorization/PG-11.3-expiry-revocation.md), [PG-16](../../modules/D07-experimentation/PG-16-benchmarking.md), [D01-F07](../../modules/D01-studio/D01-F07-command-center.md)  
**Direct consumers** — PG-17.1, PG-17.4. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F017-01 — JourneyController
Drive named stages from real prerequisites, allow exploration and return, offer opt-in presenter controls over existing views. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F017-01 — Failure semantics
Skipping ahead or replaying a chapter cannot issue evidence or duplicate approval. Preserve the original navigation, semantic controls, visual tokens and reversible user navigation.

## Architecture, data and integration
- Primary ownership under `apps/studio`. Add or adapt `JourneyController` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `nextStep(session,completedEvents,mode) → chapter,action`. No new network endpoint is implied by an internal signature.
- Bind session, completedEvents, mode to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Keep derived data outside component state. Abort stale requests on selection change. Restore focus and prior selection after leaving a drawer.

## Existing interface and change surface
S01/S02 · js/views.js V.guide and V.presenter with PG.steps in engine.js. Preserve #guideGo and existing g-* actions, benchmark, review and challenge. Test backtracking without repeated side effects. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for D01-F08
**Setup and action** — Start a fresh guide, attempt approval before RT-2, finish the required runs, confirm once and revisit the approval chapter.

**Independent check** — First attempt reports blockers. One new passport exists after revisiting. A normal navigation through the same actions yields the same gate reasons.

Use this as a proposed fixture for TS-F017-01 and TS-F017-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/D01-F08.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F017-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F017-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F017-01 — Expected outcome
Verifies: FR-F017-01

With the prerequisites satisfied in a fresh scope, exercise `JourneyController`. A signed-out visitor completes upgrade, discovery, remediation, benchmark, review and Warehouse B challenge.

### AC-F017-02 — Negative case
Verifies: BR-F017-01

Vary only the failure condition. Skipping ahead or replaying a chapter cannot issue evidence or duplicate approval. Preserve the last valid state and surface a specific reason.

### TS-F017-01 — Unit and contract
Covers: AC-F017-01, AC-F017-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Observe a novice complete the journey without narration and compare audit entries. Do not use the implementation to calculate the expected value.

### TS-F017-02 — Integration and end to end
Covers: AC-F017-01, AC-F017-02

Drive guide through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Observe a novice complete the journey without narration and compare audit entries. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/D01-F08/` using [verification template](../../templates/verification-report-template.md). Applicable standards include UI_UX_DESIGN_STANDARD, VISUALIZATION_STANDARD, ACCESSIBILITY_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-30](../../../references/v1.3/modules/M08_enterprise_studio_and_product_experience.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** tour(step,sessionId) -> next action/preconditions; no hardcoded result flags.

**Acceptance criteria (planned).** Fresh browser completes guided journey without login; changing candidate recomputes outcomes; reset works; error step can retry or resume.

**Full product extension.** Role-specific onboarding and tutorial packs.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/D01-F08.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](D01-F08-guided-demo/README.md), [acceptance and tests](D01-F08-guided-demo/acceptance-criteria.md) and [Claude Code prompt](D01-F08-guided-demo/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
