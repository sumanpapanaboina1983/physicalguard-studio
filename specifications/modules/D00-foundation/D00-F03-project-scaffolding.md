# D00-F03 · Project scaffolding

**D00 / P0 / F003** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 3 is one valid topological order.

## Outcome and journey
Establish a reproducible local project, accountable AWS usage and a reachable deployment. The delivery lead should be able to verify this result independently.

> Clean checkout starts current welcome and runs the offline suite with no AWS profile.

**Prerequisites** — [D00-F02](../../modules/D00-foundation/D00-F02-toolkit-setup.md)  
**Direct consumers** — D00-F04, D00-F05, D00-F06, D00-F08, D01-F01, PG-18.2. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F003-01 — WorkspaceBootstrap
Pin Node and package manager, add strict TypeScript workspaces, preserve Studio entry and isolate portable libraries. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F003-01 — Failure semantics
A second initialization must leave edited source intact. Never commit cloud credentials or conflate local success with public availability.

## Architecture, data and integration
- Primary ownership under `infrastructure`. Add or adapt `WorkspaceBootstrap` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `bootstrap(nodeVersion,sourceDigest,workspaceMap) → workspace`. No new network endpoint is implied by an internal signature.
- Bind nodeVersion, sourceDigest, workspaceMap to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Keep secrets in the host credential chain. Save only redacted verification facts. Separate local from preview and public targets.

## Existing interface and change surface
S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for D00-F03
**Setup and action** — Record the digest of js/twin.js. Change one comment locally. Run bootstrap twice in a disposable checkout.

**Independent check** — Neither pass replaces the comment. Compare counts of shell nodes and scripts against the original, then launch without AWS environment variables.

Use this as a proposed fixture for TS-F003-01 and TS-F003-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/D00-F03.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F003-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F003-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F003-01 — Expected outcome
Verifies: FR-F003-01

With the prerequisites satisfied in a fresh scope, exercise `WorkspaceBootstrap`. Clean checkout starts current welcome and runs the offline suite with no AWS profile.

### AC-F003-02 — Negative case
Verifies: BR-F003-01

Vary only the failure condition. A second initialization must leave edited source intact. Preserve the last valid state and surface a specific reason.

### TS-F003-01 — Unit and contract
Covers: AC-F003-01, AC-F003-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Diff vendor bytes and count six original routes on clean clone. Do not use the implementation to calculate the expected value.

### TS-F003-02 — Integration and end to end
Covers: AC-F003-01, AC-F003-02

Drive shell through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Diff vendor bytes and count six original routes on clean clone. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/visual-verification/<revision>/D00-F03/` using [verification template](../../templates/verification-report-template.md). Applicable standards include LOCAL_DEVELOPMENT_STANDARD, CLOUD_DEPLOYMENT_STANDARD, PERFORMANCE_AND_COST_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-01](../../../references/v1.3/modules/M01_application_foundation_and_access.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

For this task use the specific exit criteria above. Broader PG-01 delivery obligations are shared with the rest of the foundation module.

## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/D00-F03.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](D00-F03-project-scaffolding/README.md), [acceptance and tests](D00-F03-project-scaffolding/acceptance-criteria.md) and [Claude Code prompt](D00-F03-project-scaffolding/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
