# PG-14 · Configuration ingestion

**D03 / P1 / F034** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 73 is one valid topological order.

## Outcome and journey
Establish identity and distinguish new observed behavior from declared skills. The machine owner should be able to verify this result independently.

> Repeated event ID and identical payload produce one candidate and one impact assessment.

**Prerequisites** — [PG-02.4](../../modules/D03-machine-intelligence/PG-02.4-manifest-comparison.md), [PG-06.1](../../modules/D06-assurance-intelligence/PG-06.1-change-impact-analysis.md)  
**Direct consumers** — None. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F034-01 — ChangeAdapter
Normalize authenticated changes and local CLI manifests through one comparison use case, store source offsets and return machine-readable impact. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F034-01 — Failure semantics
Conflicting reuse of an ID or stale source version is rejected and quarantined. Keep identity separate from version and never infer inability from a failed attempt.

## Architecture, data and integration
- Primary ownership under `packages/machines`. Add or adapt `ChangeAdapter` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed HTTP operation — `POST /changes {source,eventId,before,after} → impactRef`. No new network endpoint is implied by an internal signature.
- Bind source, eventId, before, after to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Key by workspace, machine and revision. Validate nested inputs before appending. A duplicate external identifier must not overwrite another machine.

## Existing interface and change surface
S03 · #machines in js/views-machines.js V.registry, V.regForm, V.machine, V.mConf and V.partList. Bind versioned manifests to the existing editor, fork and part inspector. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for PG-14
**Setup and action** — Ingest source A event 42 three times, last with a different version. Ingest source B event 42 independently.

**Independent check** — One A change and one impact computation. Quarantine conflicting A payload. B retains an independent event namespace.

Use this as a proposed fixture for TS-F034-01 and TS-F034-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/PG-14.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F034-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F034-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F034-01 — Expected outcome
Verifies: FR-F034-01

With the prerequisites satisfied in a fresh scope, exercise `ChangeAdapter`. Repeated event ID and identical payload produce one candidate and one impact assessment.

### AC-F034-02 — Negative case
Verifies: BR-F034-01

Vary only the failure condition. Conflicting reuse of an ID or stale source version is rejected and quarantined. Preserve the last valid state and surface a specific reason.

### TS-F034-01 — Unit and contract
Covers: AC-F034-01, AC-F034-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Compare CLI and UI outputs on a fixed manifest pair and verify retry counts. Do not use the implementation to calculate the expected value.

### TS-F034-02 — Integration and end to end
Covers: AC-F034-01, AC-F034-02

Drive machine through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Compare CLI and UI outputs on a fixed manifest pair and verify retry counts. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/PG-14/` using [verification template](../../templates/verification-report-template.md). Applicable standards include DATA_MODELING_STANDARD, API_AND_CONTRACT_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-14](../../../references/v1.3/modules/M09_ai_and_ecosystem_extensions.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** ingest(event) -> accepted|duplicate|rejected, impactId; validate source and workspace.

**Acceptance criteria (planned).** Duplicate event produces one change; unauthorized/cross-session input rejected; valid change produces same impact as UI edit.

**PG-14.A — Headless adoption (P1).** Components: CLIEntryPoint, ManifestLoader, ReportFormatter, CIAdapter, ChangeEventAdapter. Proposed `compare`, `impact`, `evaluate`, `authorize` CLI commands invoke same core; last reports eligibility only. Workflow on configuration PR uses pinned fixtures, emits machine-readable report and exits nonzero for held/unknown or error. Acceptance: CI fixture with missing evidence fails; valid candidate returns eligible-for-review, not approved; no cloud secrets for deterministic checks; replay is idempotent. P2 real event integrations/SDK publication and CycloneDX/Gemara/SACM adapters.

**Full product extension.** SageMaker, GitHub, IoT, ROS 2 and fleet adapters.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/PG-14.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](PG-14-configuration-ingestion/README.md), [acceptance and tests](PG-14-configuration-ingestion/acceptance-criteria.md) and [Claude Code prompt](PG-14-configuration-ingestion/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
