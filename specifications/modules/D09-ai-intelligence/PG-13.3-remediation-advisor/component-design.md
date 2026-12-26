# RemediationDraft · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Collect allowed remediations and required checks from the deterministic impact service. Limit proposal types to reviewed reversible draft operations. |
| Core behavior | Reject waiver, direct publish, direct action and invented test IDs. For the binding example require both RT-1 and RT-2 by identity, independent of the model ordering. |
| Result and integration | Project a sandbox diff with cited cause and retests. Apply only through normal authoring and reviewer workflows after separate explicit action. |
| Persistence or local state | Keep proposals transient and store redacted interaction provenance. Mutations count committed policy and release changes. No such changes occur on suggestion. |

Use these boundaries within `packages/advisory/src/RemediationDraft.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-13.1](../../../modules/D09-ai-intelligence/PG-13.1-governance-copilot/README.md), [PG-08.4](../../../modules/D07-experimentation/PG-08.4-targeted-regression/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — None. Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**recommendation → validated preview → human review**

On `UNSAFE_WAIVER` stop at the last reliable state. Reject the suggestion, display the immutable test requirements and allow a constrained draft. Do not infer a later transition from a button click.

## Security and lifecycle

Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client. A model may explain or propose. Deterministic services retain all authority. Explicitly identify recordings and non-AI fallback.

Reject the suggestion, display the immutable test requirements and allow a constrained draft.
