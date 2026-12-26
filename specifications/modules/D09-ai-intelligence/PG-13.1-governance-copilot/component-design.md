# GroundedAnswer · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Authorize scoped record retrieval before model access. Freeze the candidate, cursor and relevant blockers and provide only redacted source fragments with stable IDs. |
| Core behavior | Ask for bounded structured facts, unknowns and references. Validate every cited ID and its entitlement. For a held assessment derive factual blocker statements directly from stored reasons. |
| Result and integration | If grounded deterministic facts exist on model failure, render a labeled template with its source. Drop unsupported claims and never offer a control override through the chat. |
| Persistence or local state | Store a redacted model receipt separately from the assessment. One source is available in this fixture. Limit answer context and expire cached content on scope changes. |

Use these boundaries within `packages/advisory/src/GroundedAnswer.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D09-F06](../../../modules/D09-ai-intelligence/D09-F06-ai-evaluation-provenance/README.md), [PG-10.1](../../../modules/D08-evidence-authorization/PG-10.1-release-gate/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-13.2](../../../modules/D09-ai-intelligence/PG-13.2-incident-investigation/README.md), [PG-13.3](../../../modules/D09-ai-intelligence/PG-13.3-remediation-advisor/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**context authorized → facts grounded → explanation displayed**

On `INVALID_CITATION` stop at the last reliable state. Suppress unsupported content. Offer the deterministic blocker list and scoped records when available. Do not infer a later transition from a button click.

## Security and lifecycle

Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client. A model may explain or propose. Deterministic services retain all authority. Explicitly identify recordings and non-AI fallback.

Suppress unsupported content. Offer the deterministic blocker list and scoped records when available.
