# D08-F07 · Audit history

**D08 / P0 / F069** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 51 is one valid topological order.

## Outcome and journey
Bind a human decision to exact immutable facts and reassess its current validity on each use. The release reviewer should be able to verify this result independently.

> An upgrade, validation and reviewer action can be reconstructed in order after reload.

**Prerequisites** — [D00-F07](../../modules/D00-foundation/D00-F07-security-configuration.md)  
**Direct consumers** — D01-F07, PG-11.1. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F069-01 — AuditJournal
Append ordered scoped events alongside state changes, provide filtered cursor reads and links to original revisions. Redact sensitive details. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F069-01 — Failure semantics
Rolled-back operation has no success event. Retry or replay cannot duplicate a decision. All critical checks use trusted stored inputs and an authoritative clock. Lock and recheck before issuance.

## Architecture, data and integration
- Primary ownership under `packages/authorization`. Add or adapt `AuditJournal` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `appendEvent(transaction,actor,subject,kind,reason,correlationId) → sequence`. No new network endpoint is implied by an internal signature.
- Bind transaction, actor, subject, kind, reason, correlationId to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Use a server-owned clock and transactions on scoped records. Persist the decision facts separately from current validity. Reject stale expected versions.

## Existing interface and change surface
S11 · #evidence → Activity in js/views-trust.js V.evidence. Keep existing filters, links and chronology. Replace fixture entries with scoped server records incrementally. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for D08-F07
**Setup and action** — Commit a candidate, roll back a review and retry its successful replacement twice. Reload via a two-row audit cursor.

**Independent check** — Chronological records reconstruct the committed changes once. No success for rollback. Page union equals the scoped full history without gaps.

Use this as a proposed fixture for TS-F069-01 and TS-F069-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/D08-F07.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F069-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F069-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F069-01 — Expected outcome
Verifies: FR-F069-01

With the prerequisites satisfied in a fresh scope, exercise `AuditJournal`. An upgrade, validation and reviewer action can be reconstructed in order after reload.

### AC-F069-02 — Negative case
Verifies: BR-F069-01

Vary only the failure condition. Rolled-back operation has no success event. Retry or replay cannot duplicate a decision. Preserve the last valid state and surface a specific reason.

### TS-F069-01 — Unit and contract
Covers: AC-F069-01, AC-F069-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Reconcile committed entity changes and audit sequence on separate reads. Do not use the implementation to calculate the expected value.

### TS-F069-02 — Integration and end to end
Covers: AC-F069-01, AC-F069-02

Drive audit through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Reconcile committed entity changes and audit sequence on separate reads. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/D08-F07/` using [verification template](../../templates/verification-report-template.md). Applicable standards include SECURITY_STANDARD, DATA_MODELING_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-12](../../../references/v1.3/modules/M08_enterprise_studio_and_product_experience.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** getSummary(scope) -> derived counts; getAudit(filter) -> ordered events; mutation + audit atomic where relevant.

**Acceptance criteria (planned).** Fork and hold changes counts; approval or expiry updates status; audit shows actor, old/new IDs and reason; no cross-session records.

**PG-12.A — Assumption and remediation visibility (P0/P1).** Components: AssumptionExplorer, ImpactReasonPanel, EvidenceDispositionView (P0), RemediationMatrixView (P1). Acceptance: click path from candidate to changed assumption, evidence and required test; show reusable/unknown reason and baseline/candidate status separately; optional matrix links each result to its run and never implies authorization.

**Full product extension.** Operational analytics, reports, enterprise retention and alerts.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/D08-F07.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](D08-F07-audit-history/README.md), [acceptance and tests](D08-F07-audit-history/acceptance-criteria.md) and [Claude Code prompt](D08-F07-audit-history/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
