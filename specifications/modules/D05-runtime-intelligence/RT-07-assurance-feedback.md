# RT-07 · Assurance feedback

**D05 / Runtime extension / F047** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 71 is one valid topological order.

## Outcome and journey
Investigate simulated drift and connect operator decisions to follow-up evidence. The fleet operator should be able to verify this result independently.

> A matching post-recovery M-001 trace resolves the route check while the finding remains in history.

**Prerequisites** — [RT-06](../../modules/D05-runtime-intelligence/RT-06-incident-management.md), [PG-09.2](../../modules/D08-evidence-authorization/PG-09.2-evidence-trust.md), [PG-06.2](../../modules/D06-assurance-intelligence/PG-06.2-evidence-invalidation.md)  
**Direct consumers** — RT-09. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F047-01 — IncidentImpact
Mark affected route evidence under review and link to v1 route check. Only clear on a matching later valid completed pass. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F047-01 — Failure semantics
A previous run, unrelated robot, failed test or aborted replay cannot close it. Time, robot, scope and command identity must match. This runtime is a bounded simulation only.

## Architecture, data and integration
- Primary ownership under `packages/runtime`. Add or adapt `IncidentImpact` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `reassess(incidentRef,affectedClaim,routeEvidence) → unresolved`. No new network endpoint is implied by an internal signature.
- Bind incidentRef, affectedClaim, routeEvidence to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Correlate episode, run, robot, proposal and command IDs. Missing samples remain unknown. Acknowledgment is distinct from observed motion.

## Existing interface and change surface
S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for RT-07
**Setup and action** — Attach an M-001 pass from before the incident, a newer pass from another robot, then a fresh matching pass.

**Independent check** — Only the last resolves the follow-up. Timeline retains the adverse finding and references the verifying run, with no retroactive deletion.

Use this as a proposed fixture for TS-F047-01 and TS-F047-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/RT-07.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F047-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F047-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F047-01 — Expected outcome
Verifies: FR-F047-01

With the prerequisites satisfied in a fresh scope, exercise `IncidentImpact`. A matching post-recovery M-001 trace resolves the route check while the finding remains in history.

### AC-F047-02 — Negative case
Verifies: BR-F047-01

Vary only the failure condition. A previous run, unrelated robot, failed test or aborted replay cannot close it. Preserve the last valid state and surface a specific reason.

### TS-F047-01 — Unit and contract
Covers: AC-F047-01, AC-F047-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Compare claim status with independent evidence times and scope tuple. Do not use the implementation to calculate the expected value.

### TS-F047-02 — Integration and end to end
Covers: AC-F047-01, AC-F047-02

Drive incident through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Compare claim status with independent evidence times and scope tuple. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/RT-07/` using [verification template](../../templates/verification-report-template.md). Applicable standards include SIMULATION_ENGINEERING_STANDARD, OBSERVABILITY_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Runtime expansion associated with [PG-12](../../../references/v1.3/modules/M08_enterprise_studio_and_product_experience.md). Apply only the relevant slice here. Record any conflict with the current owner decision.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/RT-07.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](RT-07-assurance-feedback/README.md), [acceptance and tests](RT-07-assurance-feedback/acceptance-criteria.md) and [Claude Code prompt](RT-07-assurance-feedback/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
