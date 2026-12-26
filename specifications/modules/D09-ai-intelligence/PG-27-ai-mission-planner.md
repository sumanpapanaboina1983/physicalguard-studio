# PG-27 · AI mission planner

**D09 / P1-T / F073** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 80 is one valid topological order.

## Outcome and journey
Explain observations and compare possible responses with traceable references. The engineer seeking assistance should be able to verify this result independently.

> A supported model proposal drives a simulated action only after enforcement and produces a provenance trace.

**Prerequisites** — [D09-F06](../../modules/D09-ai-intelligence/D09-F06-ai-evaluation-provenance.md), [PG-21](../../modules/D02-simulation/PG-21-robot-controllers.md), [PG-23.2](../../modules/D04-operational-governance/PG-23.2-enforcement-mode.md)  
**Direct consumers** — None. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F073-01 — PlannerAdapter
Use a server-side bounded model request for one action. Validate schema and capability then route through policy. Label fallback and actual source. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F073-01 — Failure semantics
Unavailable model, invalid output or exhausted budget cannot dispatch an unvalidated action. AI outputs are proposals only. Apply policy independently and preserve a deterministic route when models are unavailable.

## Architecture, data and integration
- Primary ownership under `packages/advisory`. Add or adapt `PlannerAdapter` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `plan(observation,goal,actionSchema,budget) → proposedAction`. No new network endpoint is implied by an internal signature.
- Bind observation, goal, actionSchema, budget to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Bound calls and input length. No autonomous approval or dispatch. Treat model output as untrusted until checked by a deterministic validator.

## Existing interface and change surface
S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for PG-27
**Setup and action** — Inject a supported virtual proposal, an unknown verb, then a response arriving after the run deadline.

**Independent check** — Only the first reaches the deterministic policy evaluator. No direct actuator invocation. Late output is recorded as expired and cannot replace the fallback.

Use this as a proposed fixture for TS-F073-01 and TS-F073-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/PG-27.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F073-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F073-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F073-01 — Expected outcome
Verifies: FR-F073-01

With the prerequisites satisfied in a fresh scope, exercise `PlannerAdapter`. A supported model proposal drives a simulated action only after enforcement and produces a provenance trace.

### AC-F073-02 — Negative case
Verifies: BR-F073-01

Vary only the failure condition. Unavailable model, invalid output or exhausted budget cannot dispatch an unvalidated action. Preserve the last valid state and surface a specific reason.

### TS-F073-01 — Unit and contract
Covers: AC-F073-01, AC-F073-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Compare proposal, validated policy receipt and actual virtual actuator log. Do not use the implementation to calculate the expected value.

### TS-F073-02 — Integration and end to end
Covers: AC-F073-01, AC-F073-02

Drive lab through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Compare proposal, validated policy receipt and actual virtual actuator log. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/PG-27/` using [verification template](../../templates/verification-report-template.md). Applicable standards include AI_ENGINEERING_STANDARD, SECURITY_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-27](../../../references/v1.3/modules/M09_ai_and_ecosystem_extensions.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** plan(mission,observation) -> typed proposal or safe failure; max calls/steps; no arbitrary tools.

**Acceptance criteria (planned).** Live supported mission produces valid proposal; unauthorized proposal is evaluated by same policy; malformed/timeout cannot execute; demo fallback labeled replay.

**PG-27.A — Genuine AI target (P1-T alternative to PG-28).** W0 spike: scoped Bedrock access, structured observations, strict action schema, bounded inference and action execution; capture actual response/model ID and trace. Choose this path only if it demonstrates a meaningful observed capability difference. Acceptance: live output drives a supported simulated action, invalid proposal never executes, outage uses clearly tagged deterministic fallback; no LLM authority over gate. No arbitrary tools or physical commands.

**Full product extension.** Multi-model planning, agent evaluation.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/PG-27.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](PG-27-ai-mission-planner/README.md), [acceptance and tests](PG-27-ai-mission-planner/acceptance-criteria.md) and [Claude Code prompt](PG-27-ai-mission-planner/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
