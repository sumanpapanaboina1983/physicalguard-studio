# PG-15 · Additional scenario packs

**D02 / P1 / F025** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 72 is one valid topological order.

## Outcome and journey
Run repeatable virtual experiments, then reconstruct exactly what occurred. The robotics engineer should be able to verify this result independently.

> Selecting the new pack exposes its separate assumptions and coverage.

**Prerequisites** — [PG-08.1](../../modules/D07-experimentation/PG-08.1-scenario-registry.md), [PG-22](../../modules/D02-simulation/PG-22-mission-environment-editor.md)  
**Direct consumers** — None. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F025-01 — PackLoader
Add an inspection-site variant through the same scenario schema and map its tasks to existing primitives. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F025-01 — Failure semantics
Missing asset rights or incompatible schema rejects the pack before activation. No hardware transport. Keep physics steps, proposals, observed facts and display rendering separate.

## Architecture, data and integration
- Primary ownership under `packages/simulation`. Add or adapt `PackLoader` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `importPack(version,scenarios,assets,license) → packRef`. No new network endpoint is implied by an internal signature.
- Bind version, scenarios, assets, license to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Advance virtual time independently of refresh rate. Label the actual execution source, bound worker lifetime and ignore frames after cancellation.

## Existing interface and change surface
S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for PG-15
**Setup and action** — Use a pack with names colliding with the base scenario, first without rights metadata and then with namespaced IDs and permission records.

**Independent check** — Reject incomplete pack atomically. Activate the repaired version in its own namespace. Remove it and compare base registry digests.

Use this as a proposed fixture for TS-F025-01 and TS-F025-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/PG-15.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F025-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F025-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F025-01 — Expected outcome
Verifies: FR-F025-01

With the prerequisites satisfied in a fresh scope, exercise `PackLoader`. Selecting the new pack exposes its separate assumptions and coverage.

### AC-F025-02 — Negative case
Verifies: BR-F025-01

Vary only the failure condition. Missing asset rights or incompatible schema rejects the pack before activation. Preserve the last valid state and surface a specific reason.

### TS-F025-01 — Unit and contract
Covers: AC-F025-01, AC-F025-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Run the original warehouse golden case before and after pack import. Do not use the implementation to calculate the expected value.

### TS-F025-02 — Integration and end to end
Covers: AC-F025-01, AC-F025-02

Drive lab through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Run the original warehouse golden case before and after pack import. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/PG-15/` using [verification template](../../templates/verification-report-template.md). Applicable standards include SIMULATION_ENGINEERING_STANDARD, PERFORMANCE_AND_COST_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-15](../../../references/v1.3/modules/M09_ai_and_ecosystem_extensions.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** loadPack(packId) -> entities, policies, scenarios, expected dependencies; fidelity labels.

**Acceptance criteria (planned).** Pack loads without changing core engines; gripper/site change invalidates expected claims; disclose rule-only environments.

**Full product extension.** Full virtual environments and industry-specific libraries.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/PG-15.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](PG-15-additional-scenario-packs/README.md), [acceptance and tests](PG-15-additional-scenario-packs/acceptance-criteria.md) and [Claude Code prompt](PG-15-additional-scenario-packs/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
