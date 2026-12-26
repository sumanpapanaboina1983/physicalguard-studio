# DispositionIndex · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Load actual evidence records by immutable ID and current target. Missing records never inherit reuse from an existing candidate or summary flag. |
| Core behavior | Evaluate impact and applicability for the target. Mark affected evidence stale, reject incompatible items and allow reuse only with explicit compatibility and sufficient trust. |
| Result and integration | Emit reasoned per-target dispositions and collect required replacements. A stale candidate projection leaves the old decision and original test outcome unchanged. |
| Persistence or local state | Key projections by target fingerprint and evidence ID. Recompute on removal, expiry and policy changes without rewriting historical evidence. |

Use these boundaries within `packages/assurance/src/DispositionIndex.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-06.1](../../../modules/D06-assurance-intelligence/PG-06.1-change-impact-analysis/README.md), [PG-06.4](../../../modules/D06-assurance-intelligence/PG-06.4-evidence-applicability/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [RT-07](../../../modules/D05-runtime-intelligence/RT-07-assurance-feedback/README.md), [PG-06.3](../../../modules/D06-assurance-intelligence/PG-06.3-incremental-assurance/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**evidence discovered → applicability evaluated → projected**

On `PROOF_REMOVED` stop at the last reliable state. Clear reuse for this target and request a replacement. Preserve the earlier historic assessment. Do not infer a later transition from a button click.

## Security and lifecycle

Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure. Unknown dependencies trigger broader testing or hold. Preserve original claims, explanations and historical evidence.

Clear reuse for this target and request a replacement. Preserve the earlier historic assessment.
