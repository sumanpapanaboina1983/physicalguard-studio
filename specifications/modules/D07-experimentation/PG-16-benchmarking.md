# PG-16 · Benchmarking

**D07 / P0 / F060** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 50 is one valid topological order.

## Outcome and journey
Evaluate actual observations against independent expectations and quantify selective retesting. The validation engineer should be able to verify this result independently.

> Identical comparable runs show counts, matched judgments and links to raw case results.

**Prerequisites** — [PG-08.4](../../modules/D07-experimentation/PG-08.4-targeted-regression.md), [PG-10.1](../../modules/D08-evidence-authorization/PG-10.1-release-gate.md)  
**Direct consumers** — D01-F08, PG-29, PG-17.3. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F060-01 — BenchmarkHarness
Enumerate full suite independently, compare critical recall, reuse accuracy, gate agreement, execution count and repeated wall time. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F060-01 — Failure semantics
Remove one mandatory affected ID to force failure even if both gates held. Empty reference shows N/A. The selector never defines the full reference set or its expected failures. Missing facts stay inconclusive.

## Architecture, data and integration
- Primary ownership under `packages/experiments`. Add or adapt `BenchmarkHarness` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `compareSuites(frozenInputs,labels,full,targeted) → misses,agreement`. No new network endpoint is implied by an internal signature.
- Bind frozenInputs, labels, full, targeted to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Freeze inputs before running. Store terminal outcome, exact selected IDs and exclusions. Independent checks must not import the selector to derive expected output.

## Existing interface and change surface
S10 · #lab → Validation → Benchmark in js/views-lab.js V.vBench with js/catalog.js. Pin the comparison scope and distinguish the demo catalog from real test timings. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for PG-16
**Setup and action** — Use four passing reference cases A–D. Mark B and D affected. Select B and D, then select B alone with the same gate.

**Independent check** — First yields 2 of 4 and 50% fewer selected cases on this synthetic input. Second reports D missing and suppresses reduction. Do not promote fixture ratios to measured benefit.

Use this as a proposed fixture for TS-F060-01 and TS-F060-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/PG-16.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F060-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F060-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F060-01 — Expected outcome
Verifies: FR-F060-01

With the prerequisites satisfied in a fresh scope, exercise `BenchmarkHarness`. Identical comparable runs show counts, matched judgments and links to raw case results.

### AC-F060-02 — Negative case
Verifies: BR-F060-01

Vary only the failure condition. Remove one mandatory affected ID to force failure even if both gates held. Empty reference shows N/A. Preserve the last valid state and surface a specific reason.

### TS-F060-01 — Unit and contract
Covers: AC-F060-01, AC-F060-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Recalculate set differences and timing medians from raw exports without selector logic. Do not use the implementation to calculate the expected value.

### TS-F060-02 — Integration and end to end
Covers: AC-F060-01, AC-F060-02

Drive benchmark through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Recalculate set differences and timing medians from raw exports without selector logic. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/benchmarks/<revision>/PG-16/` using [verification template](../../templates/verification-report-template.md). Applicable standards include ACCEPTANCE_TEST_STANDARD, EVIDENCE_AND_VERIFICATION_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-16](../../../references/v1.3/modules/M06_experimentation,_validation_and_evidence.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** compare(fullOutcomes,selectedOutcomes,groundTruth) -> counts, recall, misses, reduction, timings; disclose sample size.

**Acceptance criteria (planned).** Seed missed critical failure and benchmark fails; full suite does not use selector; zero denominator reported N/A; repeated runs produce reproducible report; no invented savings.

**PG-16.A — Incremental correctness benchmark (P0).** Components: IndependentLabelCorpus, ColdRecomputeOracle, IncrementalComparator, BenchmarkExporter. Compare independently labeled assumption impacts and full-suite failures with incremental output; report critical recall, misses, evidence reuse accuracy, scope/runtime, gate mismatches, unknown/full fallback. Acceptance: 100% critical recall and zero unsupported approvals on seeded corpus; inject a selector miss and ensure benchmark fails; report actual numbers and corpus size, not a guaranteed savings percentage.

**Full product extension.** Cross-environment evaluation datasets, longitudinal metrics.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/PG-16.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](PG-16-benchmarking/README.md), [acceptance and tests](PG-16-benchmarking/acceptance-criteria.md) and [Claude Code prompt](PG-16-benchmarking/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
