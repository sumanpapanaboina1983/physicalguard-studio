# D00-F01 · Hackathon compliance

**D00 / P0 / F001** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 1 is one valid topological order.

## Outcome and journey
Establish a reproducible local project, accountable AWS usage and a reachable deployment. The delivery lead should be able to verify this result independently.

> One declared category and an assigned row per HC item produce a reviewable tracker.

**Prerequisites** — Start here. No upstream feature.  
**Direct consumers** — D00-F02, D00-F09. Treat consumers as integration targets. Do not implement them in this slice.

## Existing starter
Inspect infrastructure/register.mjs, tests/starter/register.test.mjs and specifications/hackathon/register.json. The starter verifies field presence only. Extend its checks for category and rights without storing private records. Do not require a receipt before submission.

## Behavior and boundaries
### FR-F001-01 — SubmissionRegister
Review the current terms, map each obligation to an owner and proof, separate private eligibility from public deliverables. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F001-01 — Failure semantics
Two tags or missing rights confirmation block sign-off. Never commit cloud credentials or conflate local success with public availability.

## Architecture, data and integration
- Primary ownership under `infrastructure`. Add or adapt `SubmissionRegister` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `checkEntry(ruleVersion,teamSize,category,requirements) → blockers`. No new network endpoint is implied by an internal signature.
- Bind ruleVersion, teamSize, category, requirements to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Keep secrets in the host credential chain. Save only redacted verification facts. Separate local from preview and public targets.

## Existing interface and change surface
Delivery record · specifications/hackathon and evidence/hackathon-compliance. Use existing public landing links if applicable. No administrative screens. Use [integration map](../../experience-design/screen-integration-map.md). No new end-user page is required.

## Reproducible example for D00-F01
**Setup and action** — Use the 11 HC rows with one declared category. Remove HC03 and duplicate HC02.

**Independent check** — Report both IDs even if the count remains 11. Restore HC03 as pending and retain the blocker until a reviewer checks genuine use.

Use this as a proposed fixture for TS-F001-01 and TS-F001-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/D00-F01.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F001-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F001-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F001-01 — Expected outcome
Verifies: FR-F001-01

With the prerequisites satisfied in a fresh scope, exercise `SubmissionRegister`. One declared category and an assigned row per HC item produce a reviewable tracker.

### AC-F001-02 — Negative case
Verifies: BR-F001-01

Vary only the failure condition. Two tags or missing rights confirmation block sign-off. Preserve the last valid state and surface a specific reason.

### TS-F001-01 — Unit and contract
Covers: AC-F001-01, AC-F001-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Compare tracker manually with the current submission form. Do not use the implementation to calculate the expected value.

### TS-F001-02 — Integration and end to end
Covers: AC-F001-01, AC-F001-02

Drive docs through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Compare tracker manually with the current submission form. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/hackathon-compliance/<revision>/D00-F01/` using [verification template](../../templates/verification-report-template.md). Applicable standards include LOCAL_DEVELOPMENT_STANDARD, CLOUD_DEPLOYMENT_STANDARD, PERFORMANCE_AND_COST_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-01](../../../references/v1.3/modules/M01_application_foundation_and_access.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

For this task use the specific exit criteria above. Broader PG-01 delivery obligations are shared with the rest of the foundation module.

## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/D00-F01.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](D00-F01-hackathon-compliance/README.md), [acceptance and tests](D00-F01-hackathon-compliance/acceptance-criteria.md) and [Claude Code prompt](D00-F01-hackathon-compliance/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
