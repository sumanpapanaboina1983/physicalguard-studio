# D00-F02 · Toolkit setup

**D00 / P0 / F002** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 2 is one valid topological order.

## Outcome and journey
Establish a reproducible local project, accountable AWS usage and a reachable deployment. The delivery lead should be able to verify this result independently.

> A fresh Claude session discovers aws-amplify and its action links to an actual revision.

**Prerequisites** — [D00-F01](../../modules/D00-foundation/D00-F01-hackathon-compliance.md)  
**Direct consumers** — D00-F03. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F002-01 — SkillEvidence
Verify CLI help, add the Amplify skill through the Toolkit, restart Claude Code, invoke it for a real project change and capture sanitized diff. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F002-01 — Failure semantics
Installation alone or a screenshot with credentials cannot satisfy usage. Never commit cloud credentials or conflate local success with public availability.

## Architecture, data and integration
- Primary ownership under `infrastructure`. Add or adapt `SkillEvidence` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `recordUsage(cliVersion,installRef,skillInvocation,commit) → proof`. No new network endpoint is implied by an internal signature.
- Bind cliVersion, installRef, skillInvocation, commit to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Keep secrets in the host credential chain. Save only redacted verification facts. Separate local from preview and public targets.

## Existing interface and change surface
Delivery record · specifications/hackathon and evidence/hackathon-compliance. Use existing public landing links if applicable. No administrative screens. Use [integration map](../../experience-design/screen-integration-map.md). No new end-user page is required.

## Reproducible example for D00-F02
**Setup and action** — Give the reviewer an install transcript and a diff without an invocation. Add an invocation pointing to another commit.

**Independent check** — Both sets remain incomplete. Provide a sanitized invocation for the same change and have the reviewer reproduce skill discovery independently.

Use this as a proposed fixture for TS-F002-01 and TS-F002-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/D00-F02.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F002-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F002-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F002-01 — Expected outcome
Verifies: FR-F002-01

With the prerequisites satisfied in a fresh scope, exercise `SkillEvidence`. A fresh Claude session discovers aws-amplify and its action links to an actual revision.

### AC-F002-02 — Negative case
Verifies: BR-F002-01

Vary only the failure condition. Installation alone or a screenshot with credentials cannot satisfy usage. Preserve the last valid state and surface a specific reason.

### TS-F002-01 — Unit and contract
Covers: AC-F002-01, AC-F002-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Match the preserved invocation to the repository diff and installation transcript. Do not use the implementation to calculate the expected value.

### TS-F002-02 — Integration and end to end
Covers: AC-F002-01, AC-F002-02

Drive docs through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Match the preserved invocation to the repository diff and installation transcript. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/hackathon-compliance/<revision>/D00-F02/` using [verification template](../../templates/verification-report-template.md). Applicable standards include LOCAL_DEVELOPMENT_STANDARD, CLOUD_DEPLOYMENT_STANDARD, PERFORMANCE_AND_COST_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-01](../../../references/v1.3/modules/M01_application_foundation_and_access.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

For this task use the specific exit criteria above. Broader PG-01 delivery obligations are shared with the rest of the foundation module.

## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/D00-F02.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](D00-F02-toolkit-setup/README.md), [acceptance and tests](D00-F02-toolkit-setup/acceptance-criteria.md) and [Claude Code prompt](D00-F02-toolkit-setup/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
