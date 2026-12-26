# D04-F06 · Policy versioning

**D04 / P0 / F040** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 33 is one valid topological order.

## Outcome and journey
Apply explicit permission rules to proposed simulated actions independently of machine skill. The policy owner should be able to verify this result independently.

> Only a confirmed revision affects active decisions and history still shows previous rules.

**Prerequisites** — [PG-04.1](../../modules/D04-operational-governance/PG-04.1-policy-studio.md), [PG-04.2](../../modules/D04-operational-governance/PG-04.2-policy-engine.md)  
**Direct consumers** — PG-23.2. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F040-01 — PolicyPublisher
Validate schema and conflicts, preview impacted decisions, append version, advance scoped head and publish invalidation event atomically. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F040-01 — Failure semantics
Concurrent publish against the same head succeeds once and returns one conflict. Only isolated experiments may observe a would-deny execution. Denied and unknown commands cannot reach an enforced actuator.

## Architecture, data and integration
- Primary ownership under `packages/policy`. Add or adapt `PolicyPublisher` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `publish(draftId,expectedHead,reason) → newVersion`. No new network endpoint is implied by an internal signature.
- Bind draftId, expectedHead, reason to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Audit policy version and safe reason codes. A browser preview carries no authority. Reject client-controlled grants and expired approvals.

## Existing interface and change surface
S05 · #policies in js/views-trust.js V.polTest, V.polLib, V.polEdit and V.ctrl3. Reuse draft, version and control views. Confirm published version on the next run. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for D04-F06
**Setup and action** — Publish two drafts based on policy head 12 in parallel. Restore the older version through a new draft.

**Independent check** — One publish wins and one conflicts. Restoration appends a new revision, preserves history and forces dependent assessments to recheck.

Use this as a proposed fixture for TS-F040-01 and TS-F040-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/D04-F06.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F040-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F040-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F040-01 — Expected outcome
Verifies: FR-F040-01

With the prerequisites satisfied in a fresh scope, exercise `PolicyPublisher`. Only a confirmed revision affects active decisions and history still shows previous rules.

### AC-F040-02 — Negative case
Verifies: BR-F040-01

Vary only the failure condition. Concurrent publish against the same head succeeds once and returns one conflict. Preserve the last valid state and surface a specific reason.

### TS-F040-01 — Unit and contract
Covers: AC-F040-01, AC-F040-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Inspect transaction event count and replay the prior version independently. Do not use the implementation to calculate the expected value.

### TS-F040-02 — Integration and end to end
Covers: AC-F040-01, AC-F040-02

Drive policy through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Inspect transaction event count and replay the prior version independently. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/D04-F06/` using [verification template](../../templates/verification-report-template.md). Applicable standards include SECURITY_STANDARD, DATA_MODELING_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-04](../../../references/v1.3/modules/M03_operational_policy_and_enforcement.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** evaluate(policyVersion,actor,action,asset,site,context) -> allow|deny|unknown, matchedRuleIds, reasons.

**Acceptance criteria (planned).** Same inputs produce same decision; allowed standard asset passes; controlled asset denied; conflicting allow/deny denies; missing site or unknown action never allows.

**PG-04.A — Permission vs inability (P0).** Components: RestrictionClassifier, PolicyPredicateEvaluator, ControlRequirementResolver. Rule contract references explicit control ID and required assumption IDs; policy permission never inferred from absent capability. Acceptance: same forbidden target with baseline incapacity and candidate capability remains denied; removing required control makes gate hold even if no prohibited event has yet occurred. P2: OPA/Rego and Gemara mappings, not a dependency for MVP.

**Full product extension.** Policy-as-code exports, OPA adapter, organizational inheritance.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/D04-F06.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](D04-F06-policy-versioning/README.md), [acceptance and tests](D04-F06-policy-versioning/acceptance-criteria.md) and [Claude Code prompt](D04-F06-policy-versioning/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
