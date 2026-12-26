# D01-F02 · Application shell

**D01 / P0 / F011** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 11 is one valid topological order.

## Outcome and journey
Keep the existing visually rich Studio usable across guided and independent journeys. The studio user should be able to verify this result independently.

> An evidence drill-down returns to the same version and selected row after Back.

**Prerequisites** — [D01-F01](../../modules/D01-studio/D01-F01-design-system.md), [D00-F07](../../modules/D00-foundation/D00-F07-security-configuration.md)  
**Direct consumers** — D01-F03, D01-F06. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F011-01 — StudioRouter
Restore six hashes plus nested tabs, persist context in scoped state, confirm draft loss and distinguish session expiry from reset. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F011-01 — Failure semantics
An invalid deep link or expired scope offers safe restart without showing stale data. Preserve the original navigation, semantic controls, visual tokens and reversible user navigation.

## Architecture, data and integration
- Primary ownership under `apps/studio`. Add or adapt `StudioRouter` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `navigate(hash,selection,returnTo,session) → view`. No new network endpoint is implied by an internal signature.
- Bind hash, selection, returnTo, session to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Keep derived data outside component state. Abort stale requests on selection change. Restore focus and prior selection after leaving a drawer.

## Existing interface and change surface
S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for D01-F02
**Setup and action** — Open EV-104 from the v2 comparison with a filter. Press Back twice, then Forward. Repeat after reset.

**Independent check** — Before reset restore the originating filter, focus and version. After reset offer the new session without redisplaying old details.

Use this as a proposed fixture for TS-F011-01 and TS-F011-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/D01-F02.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F011-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F011-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F011-01 — Expected outcome
Verifies: FR-F011-01

With the prerequisites satisfied in a fresh scope, exercise `StudioRouter`. An evidence drill-down returns to the same version and selected row after Back.

### AC-F011-02 — Negative case
Verifies: BR-F011-01

Vary only the failure condition. An invalid deep link or expired scope offers safe restart without showing stale data. Preserve the last valid state and surface a specific reason.

### TS-F011-01 — Unit and contract
Covers: AC-F011-01, AC-F011-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Check URL, focus, selection and row count before and after return. Do not use the implementation to calculate the expected value.

### TS-F011-02 — Integration and end to end
Covers: AC-F011-01, AC-F011-02

Drive shell through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Check URL, focus, selection and row count before and after return. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/visual-verification/<revision>/D01-F02/` using [verification template](../../templates/verification-report-template.md). Applicable standards include UI_UX_DESIGN_STANDARD, VISUALIZATION_STANDARD, ACCESSIBILITY_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-25](../../../references/v1.3/modules/M01_application_foundation_and_access.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** createSession(seedId) -> session cookie + workspace; reset creates new namespace; expiry configurable.

**Acceptance criteria (planned).** Two independent browsers cannot read or modify each other’s records by changing IDs; reset does not alter seed or other session; expired session denied.

**Full product extension.** Production organizations, tenancy, SSO and RBAC.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/D01-F02.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](D01-F02-application-shell/README.md), [acceptance and tests](D01-F02-application-shell/acceptance-criteria.md) and [Claude Code prompt](D01-F02-application-shell/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
