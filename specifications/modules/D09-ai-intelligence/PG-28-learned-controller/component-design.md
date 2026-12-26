# LearnedAdapter · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Check redistribution rights, model digest, tensor shape and normalized ranges in a sandbox. Require a reviewed supported runtime before loading weights. |
| Core behavior | Compare a pinned finite observation to a trusted reference tensor and bounded output tolerances. In the probe finite refers to decoder output after successful load. |
| Result and integration | Reject non-finite actions, unsupported dimensions or out-of-range values. Forward a valid proposal only to the policy boundary. No automatic promotion based on a model score. |
| Persistence or local state | Keep model manifest, normalization revision, reference vectors and decoder bounds together. Remove unlicensed weights and clearly label any recorded output. |

Use these boundaries within `packages/advisory/src/LearnedAdapter.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D09-F06](../../../modules/D09-ai-intelligence/D09-F06-ai-evaluation-provenance/README.md), [PG-21](../../../modules/D02-simulation/PG-21-robot-controllers/README.md), [PG-23.2](../../../modules/D04-operational-governance/PG-23.2-enforcement-mode/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — None. Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**artifact verified → tensor validated → intent decoded**

On `INVALID_TENSOR` stop at the last reliable state. Disable inference for this model revision and use a clearly labeled non-learned option only on request. Do not infer a later transition from a button click.

## Security and lifecycle

Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client. A model may explain or propose. Deterministic services retain all authority. Explicitly identify recordings and non-AI fallback.

Disable inference for this model revision and use a clearly labeled non-learned option only on request.
