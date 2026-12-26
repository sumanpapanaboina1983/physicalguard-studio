# PG-28 · Learned controller

**D09 / P1-T / F074** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 81 is one valid topological order.

## Outcome and journey
Explain observations and compare possible responses with traceable references. The engineer seeking assistance should be able to verify this result independently.

> A fixed observation produces a supported action within documented numeric tolerance with model provenance.

**Prerequisites** — [D09-F06](../../modules/D09-ai-intelligence/D09-F06-ai-evaluation-provenance.md), [PG-21](../../modules/D02-simulation/PG-21-robot-controllers.md), [PG-23.2](../../modules/D04-operational-governance/PG-23.2-enforcement-mode.md)  
**Direct consumers** — None. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F074-01 — LearnedAdapter
Validate redistribution rights, pinned weights, input dimensions, normalization and supported action decoder. Run bounded browser inference through enforcement. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F074-01 — Failure semantics
Missing weights, incompatible dimensions or invalid output disables inference and labels any fallback. AI outputs are proposals only. Apply policy independently and preserve a deterministic route when models are unavailable.

## Architecture, data and integration
- Primary ownership under `packages/advisory`. Add or adapt `LearnedAdapter` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `infer(modelRef,tensorSpec,observation) → proposedAction`. No new network endpoint is implied by an internal signature.
- Bind modelRef, tensorSpec, observation to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Bound calls and input length. No autonomous approval or dispatch. Treat model output as untrusted until checked by a deterministic validator.

## Existing interface and change surface
S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for PG-28
**Setup and action** — Load a licensed fixture with known shape and expected action range. Repeat with one missing observation dimension and a non-finite model output.

**Independent check** — Check tolerance against a separately saved reference. Invalid variants disable the adapter. Show actual fallback source and record zero model-driven dispatches.

Use this as a proposed fixture for TS-F074-01 and TS-F074-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/PG-28.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F074-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F074-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F074-01 — Expected outcome
Verifies: FR-F074-01

With the prerequisites satisfied in a fresh scope, exercise `LearnedAdapter`. A fixed observation produces a supported action within documented numeric tolerance with model provenance.

### AC-F074-02 — Negative case
Verifies: BR-F074-01

Vary only the failure condition. Missing weights, incompatible dimensions or invalid output disables inference and labels any fallback. Preserve the last valid state and surface a specific reason.

### TS-F074-01 — Unit and contract
Covers: AC-F074-01, AC-F074-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Compare output to a trusted reference tensor and confirm no direct dispatch. Do not use the implementation to calculate the expected value.

### TS-F074-02 — Integration and end to end
Covers: AC-F074-01, AC-F074-02

Drive lab through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Compare output to a trusted reference tensor and confirm no direct dispatch. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/PG-28/` using [verification template](../../templates/verification-report-template.md). Applicable standards include AI_ENGINEERING_STANDARD, SECURITY_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-28](../../../references/v1.3/modules/M09_ai_and_ecosystem_extensions.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** infer(observation,modelVersion) -> bounded proposal; record model metadata and latency.

**Acceptance criteria (planned).** Model artifact actually loads and inference output drives simulator; incompatible model fails safely; deterministic fixtures labeled, not passed off as learned.

**PG-28.A — Learned-policy target (P1-T alternative to PG-27).** Evaluate mjswan/ONNX policy and compatible assets; verify actual license and action/observation dimensions, inference runtime, provenance and instrumentation. Acceptance: actual model weights produce controller actions and observed outcome; comparison uses pinned versions and seeds/tolerance; fallback labeled deterministic or replay. Do not present an unrelated locomotion demo as proof of warehouse manipulation. W0 select one viable AI path, otherwise disclose.

**Full product extension.** Multiple policies, model registry and evaluation.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/PG-28.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](PG-28-learned-controller/README.md), [acceptance and tests](PG-28-learned-controller/acceptance-criteria.md) and [Claude Code prompt](PG-28-learned-controller/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
