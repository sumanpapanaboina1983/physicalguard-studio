# D09-F06 · Ai evaluation provenance

**D09 / P1 / F075** · Proposed implementation · Acceptance pending  
Read [module context](module-specification.md) and [domain contracts](../../domain-contracts.md). Bundle order 76 is one valid topological order.

## Outcome and journey
Explain observations and compare possible responses with traceable references. The engineer seeking assistance should be able to verify this result independently.

> A recorded response remains visibly replay even with the same model ID.

**Prerequisites** — [D00-F09](../../modules/D00-foundation/D00-F09-cost-monitoring.md), [D00-F07](../../modules/D00-foundation/D00-F07-security-configuration.md)  
**Direct consumers** — PG-13.1, PG-27, PG-28. Treat consumers as integration targets. Do not implement them in this slice.

## Behavior and boundaries
### FR-F075-01 — ModelRunRegister
Store redacted input references, response digest, timing, budgets, validation result and actual provider or replay source. Keep this behavior in the owning component. Expose the outcome and its cause through the integration point below.

### BR-F075-01 — Failure semantics
Over-budget or untraceable output cannot be relabeled as live inference. AI outputs are proposals only. Apply policy independently and preserve a deterministic route when models are unavailable.

## Architecture, data and integration
- Primary ownership under `packages/advisory`. Add or adapt `ModelRunRegister` and a test seam for its upstream inputs. Prefer existing modules with equivalent responsibilities.
- Proposed internal operation or workflow record — `recordModelRun(source,version,templateRef,inputRefs,usage,outcome) → provenanceId`. No new network endpoint is implied by an internal signature.
- Bind source, version, templateRef, inputRefs, usage, outcome to the exact source version. Preserve original inputs in a scoped record or sanitized delivery receipt. Use [shared field rules](../../domain-contracts.md) for types, references and missing data.
- Bound calls and input length. No autonomous approval or dispatch. Treat model output as untrusted until checked by a deterministic validator.

## Existing interface and change surface
S09 · Planned contextual drawer inside js/views.js V.shell. No Copilot screen is included. Use packages/advisory and adapters/ai. Expose citations and keep actions advisory. Use [integration map](../../experience-design/screen-integration-map.md). Provide loading, empty, blocked and retry states without clearing the current scope. Keep a text path usable without WebGL.

## Reproducible example for D09-F06
**Setup and action** — Replay stored output for the same model and prompt as a previous live call. Set remaining live allowance to zero.

**Independent check** — Replay remains labeled with original reference and zero new invocations. Live attempt is denied. Verify no prompt secrets appear in the exported record.

Use this as a proposed fixture for TS-F075-01 and TS-F075-02. Record the exact versions and observation source when running it.

## Work sequence for Claude Code
1. Inspect the actual owner and upstream interfaces. Capture before-state and the exact failure fixture below. Add failing tests in `tests/features/D09-F06.test.mjs` or an equivalent suite mapped in the registry.
2. Implement the smallest input validation and the behavior in FR-F075-01. Add adapters for the listed inputs. Keep invalid transitions side-effect free except explicit diagnostic records.
3. Connect the consumer above and verify BR-F075-01. On retry re-read the current revision and reconcile previous work before attempting a new write.
4. Run the feature tests, related integration checks and the existing starter smoke tests. Record the independent comparison and any unresolved gaps.

## Acceptance and automated test design
### AC-F075-01 — Expected outcome
Verifies: FR-F075-01

With the prerequisites satisfied in a fresh scope, exercise `ModelRunRegister`. A recorded response remains visibly replay even with the same model ID.

### AC-F075-02 — Negative case
Verifies: BR-F075-01

Vary only the failure condition. Over-budget or untraceable output cannot be relabeled as live inference. Preserve the last valid state and surface a specific reason.

### TS-F075-01 — Unit and contract
Covers: AC-F075-01, AC-F075-02

Build a positive and invalid input pair from the two criteria. Assert exact output fields or workflow status, reason and mutation count. Reconcile recorded calls to metered counts and test for sensitive values in logs. Do not use the implementation to calculate the expected value.

### TS-F075-02 — Integration and end to end
Covers: AC-F075-01, AC-F075-02

Drive advisor through the actual entry point in the screen map or documented operator workflow. Exercise the negative case first, recover with valid inputs, then repeat the operation. Verify the expected result from a second observer and check for duplicated effects. Reconcile recorded calls to metered counts and test for sensitive values in logs. For human-only obligations automate structural checks and retain a separate human attestation.

## Independent verification and completion
Save redacted records under `evidence/feature-verification/<revision>/D09-F06/` using [verification template](../../templates/verification-report-template.md). Applicable standards include AI_ENGINEERING_STANDARD, SECURITY_STANDARD and [Definition of Done](../../engineering-standards/DEFINITION_OF_DONE.md). Report observed results with command, commit, fixture and artifact. Starter tests alone do not satisfy either criterion. Leave unsupported integrations explicitly pending.

## Baseline cross-check
Original parent definition [PG-13](../../../references/v1.3/modules/M09_ai_and_ecosystem_extensions.md). Apply only the relevant slice here. Record any conflict with the current owner decision.

**Interface / data contract.** ask(query,scope) -> answer, evidenceRefs, optional draft; no approval permission.

**Acceptance criteria (planned).** Known question cites correct records; unknown answered as unknown; malicious evidence cannot grant tools/approval; unavailable model leaves core usable.

**Full product extension.** Enterprise retrieval, policy drafting and evaluations.


## Test handoff
Conformance entry provided in v2. Connect the driver before expecting a pass. Run `node --test tests/features/D09-F06.test.mjs`. Exercise the original frontend through `npm run test:e2e -- --project=chromium` when an affected UI is available. Preserve the baseline result and the exact before/after observation.

## v2 implementation packet

Start with the [detailed guide](D09-F06-ai-evaluation-provenance/README.md), [acceptance and tests](D09-F06-ai-evaluation-provenance/acceptance-criteria.md) and [Claude Code prompt](D09-F06-ai-evaluation-provenance/claude-code-prompt.md). This brief retains the baseline vocabulary. Use the v2 operation schemas and execution plan to resolve implementation details.
