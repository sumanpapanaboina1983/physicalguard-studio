# D00-F04 · Local environment

**D00 / P0 / F004** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 4 is one valid topological order.

## Outcome and journey
Establish a reproducible local project, accountable AWS usage and a reachable deployment. The delivery lead should be able to verify this result independently.

> Two isolated namespaces start with two machines and five seeded evidence items each.

**Prerequisites** — [D00-F03](../../modules/D00-foundation/D00-F03-project-scaffolding.md)  
**Direct consumers** — D00-F07. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F004-01 — LocalHarness
Create sample environment file with dummy values, memory repository and repeatable local seed, then add disposable SQL integration profile. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F004-01 — Failure semantics
Resetting one workspace never deletes another workspace or cloud data. Never commit cloud credentials or conflate local success with public availability.

## Architecture, data and integration
- Primary ownership under `infrastructure`. Add or adapt `LocalHarness` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `seedLocal(namespace,fixtureVersion,clock) → session`. No new network endpoint is implied by an internal signature.
- Bind namespace, fixtureVersion, clock to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Keep secrets in the host credential chain. Save only redacted verification facts. Separate local from preview and public targets.

## Existing interface and change surface
S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for D00-F04
**Setup and action** — Start guest A and guest B. Create a v2 run in A. Delay its last write, reset A, then deliver that write.

**Independent check** — Reject the old generation, preserve B byte for byte and show A the two seed machines with no v2 approval.

Use this as a proposed fixture for TS-F004-01 and TS-F004-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/D00-F04.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F004-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F004-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F004-01 — Expected outcome
Verifies: FR-F004-01

With the prerequisites satisfied in a fresh scope, exercise `LocalHarness`. Two isolated namespaces start with two machines and five seeded evidence items each.

### AC-F004-02 — Negative case
Verifies: BR-F004-01

Vary only the failure condition. Resetting one workspace never deletes another workspace or cloud data. Preserve the last valid state and surface a specific reason.

### TS-F004-01 — Unit and contract
Covers: AC-F004-01, AC-F004-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Read both scopes directly after restart and compare with seed manifest. Do not use the implementation to calculate the expected value.

### TS-F004-02 — Integration and end to end
Covers: AC-F004-01, AC-F004-02

Drive shell through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Read both scopes directly after restart and compare with seed manifest. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/visual-verification/<revision>/D00-F04/` using [verification template](../../templates/verification-report-template.md). Applicable standards include LOCAL_DEVELOPMENT_STANDARD, CLOUD_DEPLOYMENT_STANDARD, PERFORMANCE_AND_COST_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-01](../../../references/v1.3/modules/M01_application_foundation_and_access.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

For this task use the specific exit criteria above. Broader PG-01 delivery obligations are shared with the rest of the foundation module.

## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/D00-F04.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](D00-F04-local-environment/README.md), [acceptance and tests](D00-F04-local-environment/acceptance-criteria.md) and [Claude Code prompt](D00-F04-local-environment/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
