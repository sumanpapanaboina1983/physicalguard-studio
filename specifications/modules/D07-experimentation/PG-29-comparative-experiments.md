# PG-29 · Comparative experiments

**D07 / P1 / F062** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 75 is one valid topological order.

## Outcome and journey
Evaluate actual observations against independent expectations and quantify selective retesting. The validation engineer should be able to verify this result independently.

> A slower compliant variant can remain feasible while a faster violating one is excluded.

**Prerequisites** — [PG-16](../../modules/D07-experimentation/PG-16-benchmarking.md), [PG-10.1](../../modules/D08-evidence-authorization/PG-10.1-release-gate.md)  
**Direct consumers** — None. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F062-01 — RemediationMatrix
Compare baseline, changed configuration and two controls with matched seeds, test counts, elapsed time, productivity, compliance and uncertainty. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F062-01 — Failure semantics
Incomparable or incomplete coverage prevents ranking and never implies approval. The selector never defines the full reference set or its expected failures. Missing facts stay inconclusive.

## Architecture, data and integration
- Primary ownership under `packages/experiments`. Add or adapt `RemediationMatrix` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `compareAlternatives(snapshotRefs,coverage,goals) → eligibleSet`. No new network endpoint is implied by an internal signature.
- Bind snapshotRefs, coverage, goals to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Freeze inputs before running. Store terminal outcome, exact selected IDs and exclusions. Independent checks must not import the selector to derive expected output.

## Existing interface and change surface
S10 · #lab → Validation → Benchmark in js/views-lab.js V.vBench with js/catalog.js. Pin the comparison scope and distinguish the demo catalog from real test timings. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for PG-29
**Setup and action** — Compare a 3-second violating variant to a 6-second compliant one with identical coverage, then omit one mandatory observation.

**Independent check** — Only the compliant variant qualifies for ranking in the first pair. Incomplete comparisons display reasons and no preferred winner.

Use this as a proposed fixture for TS-F062-01 and TS-F062-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/PG-29.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F062-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F062-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F062-01 — Expected outcome
Verifies: FR-F062-01

With the prerequisites satisfied in a fresh scope, exercise `RemediationMatrix`. A slower compliant variant can remain feasible while a faster violating one is excluded.

### AC-F062-02 — Negative case
Verifies: BR-F062-01

Vary only the failure condition. Incomparable or incomplete coverage prevents ranking and never implies approval. Preserve the last valid state and surface a specific reason.

### TS-F062-01 — Unit and contract
Covers: AC-F062-01, AC-F062-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Recompute the feasible set directly from mandatory constraints and inspect exclusions. Do not use the implementation to calculate the expected value.

### TS-F062-02 — Integration and end to end
Covers: AC-F062-01, AC-F062-02

Drive benchmark through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Recompute the feasible set directly from mandatory constraints and inspect exclusions. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/benchmarks/<revision>/PG-29/` using [verification template](../../templates/verification-report-template.md). Applicable standards include ACCEPTANCE_TEST_STANDARD, EVIDENCE_AND_VERIFICATION_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-29](../../../references/v1.3/modules/M06_experimentation,_validation_and_evidence.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** compareRuns(runIds) -> task metrics, violations, evidence applicability, readiness; normalized scope/seed metadata.

**Acceptance criteria (planned).** Show remediation vs unmitigated candidate; warn on incomparable scopes; unsafe faster candidate never presented as eligible.

**PG-29.A — Remediation comparison (P1).** Components: ExperimentMatrixBuilder, ComparableMetrics, FeasibilityFilter, ParetoView. Compare baseline, candidate, candidate+control A/B under identical scenario/seed coverage; report productivity, observed violations, confidence/coverage, elapsed time, evidence and eligibility separately. Acceptance: no ranking of an infeasible/unknown variant as approved; incomplete or unmatched runs labeled incomparable; display actual results, no fabricated scores. Sequential comparison of baseline/candidate/remediation is P0 within PG-08/19.

**Full product extension.** Multi-objective optimization and automated experiment design.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/PG-29.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](PG-29-comparative-experiments/README.md), [acceptance and tests](PG-29-comparative-experiments/acceptance-criteria.md) and [Claude Code prompt](PG-29-comparative-experiments/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
