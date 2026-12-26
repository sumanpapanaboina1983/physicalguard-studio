# RT-02 · Behavior monitoring

**D05 / Runtime extension / F042** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 66 is one valid topological order.

## Outcome and journey
Investigate simulated drift and connect operator decisions to follow-up evidence. The fleet operator should be able to verify this result independently.

> A point two metres perpendicular to a lane produces a two metre offset.

**Prerequisites** — [RT-01](../../modules/D05-runtime-intelligence/RT-01-fleet-telemetry.md)  
**Direct consumers** — RT-03. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F042-01 — RouteMonitor
Compute shortest point-to-segment distance with clamped endpoints and record expected versus actual positions. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F042-01 — Failure semantics
Zero-length segment or missing pose cannot report a false zero deviation. Time, robot, scope and command identity must match. This runtime is a bounded simulation only.

## Architecture, data and integration
- Primary ownership under `packages/runtime`. Add or adapt `RouteMonitor` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `measure(routeVersion,segments,pose) → offsetM,closestSegment`. No new network endpoint is implied by an internal signature.
- Bind routeVersion, segments, pose to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Correlate episode, run, robot, proposal and command IDs. Missing samples remain unknown. Acknowledgment is distinct from observed motion.

## Existing interface and change surface
S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for RT-02
**Setup and action** — Use a lane from (0,0) to (4,0) in metres. Measure (2,2), then (7,4), then replace the lane with a single point.

**Independent check** — Expect distances 2 and 5 to the bounded segment. Degenerate lane returns unknown and supplies a reason to the monitor.

Use this as a proposed fixture for TS-F042-01 and TS-F042-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/RT-02.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F042-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F042-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F042-01 — Expected outcome
Verifies: FR-F042-01

With the prerequisites satisfied in a fresh scope, exercise `RouteMonitor`. A point two metres perpendicular to a lane produces a two metre offset.

### AC-F042-02 — Negative case
Verifies: BR-F042-01

Vary only the failure condition. Zero-length segment or missing pose cannot report a false zero deviation. Preserve the last valid state and surface a specific reason.

### TS-F042-01 — Unit and contract
Covers: AC-F042-01, AC-F042-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Use hand-computed line, bend, endpoint and degenerate examples. Do not use the implementation to calculate the expected value.

### TS-F042-02 — Integration and end to end
Covers: AC-F042-01, AC-F042-02

Drive incident through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Use hand-computed line, bend, endpoint and degenerate examples. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/RT-02/` using [verification template](../../templates/verification-report-template.md). Applicable standards include SIMULATION_ENGINEERING_STANDARD, OBSERVABILITY_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Runtime expansion associated with [PG-12](../../../references/v1.3/modules/M08_enterprise_studio_and_product_experience.md). Apply only the relevant slice here. Record any conflict with the current owner decision.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/RT-02.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](RT-02-behavior-monitoring/README.md), [acceptance and tests](RT-02-behavior-monitoring/acceptance-criteria.md) and [Claude Code prompt](RT-02-behavior-monitoring/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
