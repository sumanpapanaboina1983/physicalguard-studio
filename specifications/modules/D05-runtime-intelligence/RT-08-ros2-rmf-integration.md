# RT-08 · ROS 2 and Open-RMF integration

**D05 / Later / F048** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 82 is one valid topological order.

## Outcome and journey
Investigate simulated drift and connect operator decisions to follow-up evidence. The fleet operator should be able to verify this result independently.

> A known recorded pose renders in the correct warehouse lane with recording provenance.

**Prerequisites** — [RT-01](../../modules/D05-runtime-intelligence/RT-01-fleet-telemetry.md)  
**Direct consumers** — None. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F048-01 — RecordedFleetBridge
Read a scoped recorded ROS 2 or RMF sample offline, map coordinates, source clocks and IDs, document supported fields. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F048-01 — Failure semantics
An unknown transform is quarantined. No hardware publishers or credentials are loaded. Time, robot, scope and command identity must match. This runtime is a bounded simulation only.

## Architecture, data and integration
- Primary ownership under `packages/runtime`. Add or adapt `RecordedFleetBridge` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `normalize(recording,frameMap,timeBase,robotMap) → samples`. No new network endpoint is implied by an internal signature.
- Bind recording, frameMap, timeBase, robotMap to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Correlate episode, run, robot, proposal and command IDs. Missing samples remain unknown. Acknowledgment is distinct from observed motion.

## Existing interface and change surface
Operator runbook · infrastructure and evidence/deployment-verification. Surface only user-relevant availability or fallback in V.shell. Use [integration map](../../experience-design/screen-integration-map.md). No new end-user page is required.

## Reproducible example for RT-08
**Setup and action** — Use a recorded pose at (1,2) m with a known map translation of (3,0) m and zero rotation. Remove the frame mapping.

**Independent check** — First displays (4,2) with replay provenance. Second is quarantined. Inspect adapter configuration for zero publishers or control endpoints.

Use this as a proposed fixture for TS-F048-01 and TS-F048-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/RT-08.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F048-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F048-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F048-01 — Expected outcome
Verifies: FR-F048-01

With the prerequisites satisfied in a fresh scope, exercise `RecordedFleetBridge`. A known recorded pose renders in the correct warehouse lane with recording provenance.

### AC-F048-02 — Negative case
Verifies: BR-F048-01

Vary only the failure condition. An unknown transform is quarantined. No hardware publishers or credentials are loaded. Preserve the last valid state and surface a specific reason.

### TS-F048-01 — Unit and contract
Covers: AC-F048-01, AC-F048-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Replay the same recording through a reference transform and compare poses. Do not use the implementation to calculate the expected value.

### TS-F048-02 — Integration and end to end
Covers: AC-F048-01, AC-F048-02

Drive ops through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Replay the same recording through a reference transform and compare poses. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/deployment-verification/<revision>/RT-08/` using [verification template](../../templates/verification-report-template.md). Applicable standards include SIMULATION_ENGINEERING_STANDARD, OBSERVABILITY_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Runtime expansion associated with [PG-12](../../../references/v1.3/modules/M08_enterprise_studio_and_product_experience.md). Apply only the relevant slice here. Record any conflict with the current owner decision.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/RT-08.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](RT-08-ros2-rmf-integration/README.md), [acceptance and tests](RT-08-ros2-rmf-integration/acceptance-criteria.md) and [Claude Code prompt](RT-08-ros2-rmf-integration/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
