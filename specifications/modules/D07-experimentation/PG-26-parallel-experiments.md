# PG-26 · Parallel experiments

**D07 / P1 / F061** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 74 is one valid topological order.

## Outcome and journey
Evaluate actual observations against independent expectations and quantify selective retesting. The validation engineer should be able to verify this result independently.

> Two variants start from the same seed and changing one leaves the other intact.

**Prerequisites** — [PG-08.2](../../modules/D07-experimentation/PG-08.2-experiment-execution.md), [D02-F07](../../modules/D02-simulation/D02-F07-resource-management.md)  
**Direct consumers** — None. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F061-01 — BranchPool
Clone immutable inputs into independent worker leases, enforce per-session caps, clean resources and compare sequential versus concurrent outcomes. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F061-01 — Failure semantics
Worker crash or cancellation releases only its own lease and cannot report pass. The selector never defines the full reference set or its expected failures. Missing facts stay inconclusive.

## Architecture, data and integration
- Primary ownership under `packages/experiments`. Add or adapt `BranchPool` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `forkBranches(baseRef,patches,quota) → jobs`. No new network endpoint is implied by an internal signature.
- Bind baseRef, patches, quota to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Freeze inputs before running. Store terminal outcome, exact selected IDs and exclusions. Independent checks must not import the selector to derive expected output.

## Existing interface and change surface
S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for PG-26
**Setup and action** — Run branches X and Y with seed 17 and separate stores. Terminate X after tick 30, leaving Y active.

**Independent check** — Compare Y to an isolated reference run. X remains incomplete and cannot release Y’s lease. Cleanup leaves zero workers.

Use this as a proposed fixture for TS-F061-01 and TS-F061-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/PG-26.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F061-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F061-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F061-01 — Expected outcome
Verifies: FR-F061-01

With the prerequisites satisfied in a fresh scope, exercise `BranchPool`. Two variants start from the same seed and changing one leaves the other intact.

### AC-F061-02 — Negative case
Verifies: BR-F061-01

Vary only the failure condition. Worker crash or cancellation releases only its own lease and cannot report pass. Preserve the last valid state and surface a specific reason.

### TS-F061-01 — Unit and contract
Covers: AC-F061-01, AC-F061-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Compare categorical outcomes and peak worker counts with serial control. Do not use the implementation to calculate the expected value.

### TS-F061-02 — Integration and end to end
Covers: AC-F061-01, AC-F061-02

Drive lab through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Compare categorical outcomes and peak worker counts with serial control. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/PG-26/` using [verification template](../../templates/verification-report-template.md). Applicable standards include ACCEPTANCE_TEST_STANDARD, EVIDENCE_AND_VERIFICATION_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-26](../../../references/v1.3/modules/M06_experimentation,_validation_and_evidence.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** fork(base,variants) -> independent run IDs; limit concurrency; each records seed/config.

**Acceptance criteria (planned).** Two variants with conflicting policies cannot contaminate one another; cancellation frees resources; parallel and sequential deterministic results agree.

**PG-26.A — Counterfactual isolation (P1).** Components: BranchSnapshotStore, BoundedWorkerPool, CancellationToken, ExperimentBudget. Fork same baseline, independent state, policy and seed; run alternatives without writing shared baseline. Acceptance: parallel and sequential categorical results agree for deterministic fixtures; cancellation/worker crash cannot become pass; caps respected. No cloud environment per branch.

**Full product extension.** Distributed external simulator jobs.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/PG-26.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](PG-26-parallel-experiments/README.md), [acceptance and tests](PG-26-parallel-experiments/acceptance-criteria.md) and [Claude Code prompt](PG-26-parallel-experiments/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
