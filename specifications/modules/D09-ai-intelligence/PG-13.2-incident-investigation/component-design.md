# IncidentExplainer · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Restrict the source query to the selected incident and replay cursor before building any model input. Future events must never reach the prompt or cached result. |
| Core behavior | Construct an ordered factual timeline using request and acknowledgment sequence boundaries. The matrix contains no independent stopped-motion observation. |
| Result and integration | Separate confirmed events from hypotheses and missing signals. Display the cited frame and let a reviewer replay the underlying observation. Require a separate measured event for recovery. |
| Persistence or local state | Key summaries by episode, cutoff, permission scope and model version. Redact identities from any retained snippets. Never mutate incident status. |

Use these boundaries within `packages/advisory/src/IncidentExplainer.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-13.1](../../../modules/D09-ai-intelligence/PG-13.1-governance-copilot/README.md), [RT-06](../../../modules/D05-runtime-intelligence/RT-06-incident-management/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — None. Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**cutoff frozen → events selected → narrative checked**

On `FUTURE_EVENT` stop at the last reliable state. Discard the contaminated response, expire the cache entry and regenerate from the authorized prefix only. Do not infer a later transition from a button click.

## Security and lifecycle

Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client. A model may explain or propose. Deterministic services retain all authority. Explicitly identify recordings and non-AI fallback.

Discard the contaminated response, expire the cache entry and regenerate from the authorized prefix only.
