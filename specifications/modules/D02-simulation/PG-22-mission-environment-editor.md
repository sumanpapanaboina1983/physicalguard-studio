# PG-22 · Mission environment editor

**D02 / P0 / F021** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 23 is one valid topological order.

## Outcome and journey
Run repeatable virtual experiments, then reconstruct exactly what occurred. The robotics engineer should be able to verify this result independently.

> Editing Warehouse A to B creates a new identifier while the original plan remains retrievable.

**Prerequisites** — [PG-07](../../modules/D02-simulation/PG-07-virtual-warehouse.md), [PG-02.3](../../modules/D03-machine-intelligence/PG-02.3-configuration-versioning.md)  
**Direct consumers** — PG-19, PG-15. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F021-01 — SnapshotBuilder
Add constrained plan editing with keyboard coordinates, selectable mission, fixture profile, asset class, control mode and setup diff. Allow reversible demo clock changes. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F021-01 — Failure semantics
Negative zone size, off-map target or unknown asset prevents save and selects the invalid field. No hardware transport. Keep physics steps, proposals, observed facts and display rendering separate.

## Architecture, data and integration
- Primary ownership under `packages/simulation`. Add or adapt `SnapshotBuilder` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed HTTP operation — `POST /snapshots {baseId,mission,site,zonePatch,seed} → diff,id`. No new network endpoint is implied by an internal signature.
- Bind baseId, mission, site, zonePatch, seed to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Advance virtual time independently of refresh rate. Label the actual execution source, bound worker lifetime and ignore frames after cancellation.

## Existing interface and change surface
S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for PG-22
**Setup and action** — Clone Warehouse A. Change site to B and set a zone width to −1 m. Correct the width and save twice using one request key.

**Independent check** — First edit flags width with no new snapshot. Fixed input produces one new ID. Load both versions and confirm A’s geometry never changed.

Use this as a proposed fixture for TS-F021-01 and TS-F021-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/PG-22.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F021-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F021-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F021-01 — Expected outcome
Verifies: FR-F021-01

With the prerequisites satisfied in a fresh scope, exercise `SnapshotBuilder`. Editing Warehouse A to B creates a new identifier while the original plan remains retrievable.

### AC-F021-02 — Negative case
Verifies: BR-F021-01

Vary only the failure condition. Negative zone size, off-map target or unknown asset prevents save and selects the invalid field. Preserve the last valid state and surface a specific reason.

### TS-F021-01 — Unit and contract
Covers: AC-F021-01, AC-F021-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Compare serialized before and after states and both plan renderings. Do not use the implementation to calculate the expected value.

### TS-F021-02 — Integration and end to end
Covers: AC-F021-01, AC-F021-02

Drive lab through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Compare serialized before and after states and both plan renderings. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/PG-22/` using [verification template](../../templates/verification-report-template.md). Applicable standards include SIMULATION_ENGINEERING_STANDARD, PERFORMANCE_AND_COST_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-22](../../../references/v1.3/modules/M05_virtual_physical_ai_laboratory.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** buildSnapshot(base,patch) -> immutable snapshotId/hash and validation diagnostics.

**Acceptance criteria (planned).** Modify site or restricted boundary; snapshot diff visible; old snapshot unchanged; invalid coordinates or asset IDs rejected.

**Full product extension.** Scene composer, custom mission packs and imported digital twins.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/PG-22.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](PG-22-mission-environment-editor/README.md), [acceptance and tests](PG-22-mission-environment-editor/acceptance-criteria.md) and [Claude Code prompt](PG-22-mission-environment-editor/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
