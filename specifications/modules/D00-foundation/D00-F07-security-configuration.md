# D00-F07 · Security configuration

**D00 / P0 / F007** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 6 is one valid topological order.

## Outcome and journey
Establish a reproducible local project, accountable AWS usage and a reachable deployment. The delivery lead should be able to verify this result independently.

> Visitors A and B can mutate separate candidates and reset only their own.

**Prerequisites** — [D00-F04](../../modules/D00-foundation/D00-F04-local-environment.md), [D00-F06](../../modules/D00-foundation/D00-F06-domain-architecture.md)  
**Direct consumers** — D00-F05, D01-F02, PG-02.1, PG-04.1, PG-09.1, D08-F07, D09-F06, PG-17.2. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F007-01 — SessionGuard
Issue opaque session tokens on trusted server, bind actor and scope, enforce expiry, origin and operation permissions before every read or write. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F007-01 — Failure semantics
Foreign record IDs, expired cookies and forged reviewer fields grant no data or decision. Never commit cloud credentials or conflate local success with public availability.

## Architecture, data and integration
- Primary ownership under `infrastructure`. Add or adapt `SessionGuard` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed HTTP operation — `POST /sessions {seedVersion} → scopeCookie,expiresAt`. No new network endpoint is implied by an internal signature.
- Bind seedVersion to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Keep secrets in the host credential chain. Save only redacted verification facts. Separate local from preview and public targets.

## Existing interface and change surface
S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for D00-F07
**Setup and action** — Mint two guest scopes. Submit A’s candidate under B’s cookie and add reviewer=true to the payload.

**Independent check** — Deny and record no success. Use A with an expired cookie and expect 401. A new guest session cannot inherit A’s data.

Use this as a proposed fixture for TS-F007-01 and TS-F007-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/D00-F07.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F007-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F007-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F007-01 — Expected outcome
Verifies: FR-F007-01

With the prerequisites satisfied in a fresh scope, exercise `SessionGuard`. Visitors A and B can mutate separate candidates and reset only their own.

### AC-F007-02 — Negative case
Verifies: BR-F007-01

Vary only the failure condition. Foreign record IDs, expired cookies and forged reviewer fields grant no data or decision. Preserve the last valid state and surface a specific reason.

### TS-F007-01 — Unit and contract
Covers: AC-F007-01, AC-F007-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Inspect scoped store and audit after two concurrent browser sessions. Do not use the implementation to calculate the expected value.

### TS-F007-02 — Integration and end to end
Covers: AC-F007-01, AC-F007-02

Drive shell through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Inspect scoped store and audit after two concurrent browser sessions. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/security-verification/<revision>/D00-F07/` using [verification template](../../templates/verification-report-template.md). Applicable standards include LOCAL_DEVELOPMENT_STANDARD, CLOUD_DEPLOYMENT_STANDARD, PERFORMANCE_AND_COST_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-25](../../../references/v1.3/modules/M01_application_foundation_and_access.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** createSession(seedId) -> session cookie + workspace; reset creates new namespace; expiry configurable.

**Acceptance criteria (planned).** Two independent browsers cannot read or modify each other’s records by changing IDs; reset does not alter seed or other session; expired session denied.

**Full product extension.** Production organizations, tenancy, SSO and RBAC.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/D00-F07.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](D00-F07-security-configuration/README.md), [acceptance and tests](D00-F07-security-configuration/acceptance-criteria.md) and [Claude Code prompt](D00-F07-security-configuration/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
