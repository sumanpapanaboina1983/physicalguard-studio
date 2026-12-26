# ModelRunRegister · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Resolve source explicitly and validate input references, template revision and budget before any new model request. Replay reads a stored response without consuming live quota. |
| Core behavior | Record provider, model revision, timing, input digests, usage, source and output validation. A failed completion still records any reported billable usage. |
| Result and integration | Check every factual claim against a frozen evaluation set and record independent reviewer disagreements. Exclude blocked or untraceable output from live claims. |
| Persistence or local state | Persist redacted append-only receipts linked to feature, scope, run and provider request ID. Remove prompt text and tokens from regular logs. |

Use these boundaries within `packages/advisory/src/ModelRunRegister.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F09](../../../modules/D00-foundation/D00-F09-cost-monitoring/README.md), [D00-F07](../../../modules/D00-foundation/D00-F07-security-configuration/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-13.1](../../../modules/D09-ai-intelligence/PG-13.1-governance-copilot/README.md), [PG-27](../../../modules/D09-ai-intelligence/PG-27-ai-mission-planner/README.md), [PG-28](../../../modules/D09-ai-intelligence/PG-28-learned-controller/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**source resolved → metered → recorded → evaluated**

On `SOURCE_UNVERIFIED` stop at the last reliable state. Suppress live claims and block the call until the template, model and authorized input references are available. Do not infer a later transition from a button click.

## Security and lifecycle

Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client. A model may explain or propose. Deterministic services retain all authority. Explicitly identify recordings and non-AI fallback.

Suppress live claims and block the call until the template, model and authorized input references are available.
