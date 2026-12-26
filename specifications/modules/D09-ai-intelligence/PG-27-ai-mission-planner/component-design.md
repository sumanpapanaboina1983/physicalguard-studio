# PlannerAdapter · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Send at most one bounded request from the trusted service after quota reservation. Pin goal, schema, model version, allowed verbs and observation digest. |
| Core behavior | Reject untrusted fields, unknown actions, late responses, out-of-range targets and references to old observations. The model returns a proposal only. |
| Result and integration | For valid supported proposals run the deterministic interceptor and instrument the virtual actuator. No direct tool or physical control access. Fall back explicitly with new provenance. |
| Persistence or local state | Associate reservation, call receipt, parser decision and proposal ID. Meter the provider even if its result was rejected. Keep raw model credentials server-side. |

Use these boundaries within `packages/advisory/src/PlannerAdapter.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D09-F06](../../../modules/D09-ai-intelligence/D09-F06-ai-evaluation-provenance/README.md), [PG-21](../../../modules/D02-simulation/PG-21-robot-controllers/README.md), [PG-23.2](../../../modules/D04-operational-governance/PG-23.2-enforcement-mode/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — None. Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**request bounded → proposal validated → policy decision**

On `PLAN_LATE` stop at the last reliable state. Drop the late answer, close outstanding budget accounting and request a fresh observation. Do not infer a later transition from a button click.

## Security and lifecycle

Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client. A model may explain or propose. Deterministic services retain all authority. Explicitly identify recordings and non-AI fallback.

Drop the late answer, close outstanding budget accounting and request a fresh observation.
