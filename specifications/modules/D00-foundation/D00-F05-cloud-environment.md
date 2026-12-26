# D00-F05 · Cloud environment

**D00 / P0 / F005** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 9 is one valid topological order.

## Outcome and journey
Establish a reproducible local project, accountable AWS usage and a reachable deployment. The delivery lead should be able to verify this result independently.

> A second signed-out client loads the deployed shell, writes a harmless scoped record and reads only its own data.

**Prerequisites** — [D00-F03](../../modules/D00-foundation/D00-F03-project-scaffolding.md), [D00-F09](../../modules/D00-foundation/D00-F09-cost-monitoring.md), [D00-F07](../../modules/D00-foundation/D00-F07-security-configuration.md)  
**Direct consumers** — PG-18.1. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F005-01 — PreviewDeployment
Use the Amplify skill on a deployable app root, test static assets, trusted write, isolated read, migrations and rollback before selecting hosting pattern. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F005-01 — Failure semantics
A host without trusted transaction support blocks authorization rollout even when static hosting works. Never commit cloud credentials or conflate local success with public availability.

## Architecture, data and integration
- Primary ownership under `infrastructure`. Add or adapt `PreviewDeployment` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `deployPreview(commit,environment,quotaPlan) → buildRef`. No new network endpoint is implied by an internal signature.
- Bind commit, environment, quotaPlan to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Keep secrets in the host credential chain. Save only redacted verification facts. Separate local from preview and public targets.

## Existing interface and change surface
S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for D00-F05
**Setup and action** — Load the exact preview in two fresh browser contexts. Put a unique marker in A. Read from B and then reload A.

**Independent check** — B sees no marker. A recovers its value through the trusted API. Record the build ID, response codes and cleanup. A static page alone fails this check.

Use this as a proposed fixture for TS-F005-01 and TS-F005-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/D00-F05.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F005-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F005-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F005-01 — Expected outcome
Verifies: FR-F005-01

With the prerequisites satisfied in a fresh scope, exercise `PreviewDeployment`. A second signed-out client loads the deployed shell, writes a harmless scoped record and reads only its own data.

### AC-F005-02 — Negative case
Verifies: BR-F005-01

Vary only the failure condition. A host without trusted transaction support blocks authorization rollout even when static hosting works. Preserve the last valid state and surface a specific reason.

### TS-F005-01 — Unit and contract
Covers: AC-F005-01, AC-F005-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Reopen from another network and compare returned build ID with deployment logs. Do not use the implementation to calculate the expected value.

### TS-F005-02 — Integration and end to end
Covers: AC-F005-01, AC-F005-02

Drive shell through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Reopen from another network and compare returned build ID with deployment logs. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/visual-verification/<revision>/D00-F05/` using [verification template](../../templates/verification-report-template.md). Applicable standards include LOCAL_DEVELOPMENT_STANDARD, CLOUD_DEPLOYMENT_STANDARD, PERFORMANCE_AND_COST_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-01](../../../references/v1.3/modules/M01_application_foundation_and_access.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

For this task use the specific exit criteria above. Broader PG-01 delivery obligations are shared with the rest of the foundation module.

## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/D00-F05.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](D00-F05-cloud-environment/README.md), [acceptance and tests](D00-F05-cloud-environment/acceptance-criteria.md) and [Claude Code prompt](D00-F05-cloud-environment/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
