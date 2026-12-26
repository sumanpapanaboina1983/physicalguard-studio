# ApplicabilityChecker · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Require a complete dependency fingerprint and declared applicability dimensions. Compare environment, components, action, policy, controls, evaluator and observation method against the target. |
| Core behavior | Ignore a difference only where a reviewed dependency declaration proves irrelevance. Treat unspecified dimensions as unknown. Check issuedAt inclusive and validUntil exclusive. |
| Result and integration | Return per-dimension explanations and an aggregate result. In the matrix issuedAt is zero. Applicability alone cannot raise the trust level of an observation. |
| Persistence or local state | Persist applicability projections under evidence ID and exact target revision with a maximum validity time. Re-evaluate after scope change or expiry. |

Use these boundaries within `packages/assurance/src/ApplicabilityChecker.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-05.2](../../../modules/D06-assurance-intelligence/PG-05.2-assumption-registry/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-06.2](../../../modules/D06-assurance-intelligence/PG-06.2-evidence-invalidation/README.md), [PG-09.2](../../../modules/D08-evidence-authorization/PG-09.2-evidence-trust/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**scope pinned → dimensions compared → applicable or blocked**

On `FINGERPRINT_UNKNOWN` stop at the last reliable state. Reject reuse, expose the missing dependency and revalidate from a complete observation. Do not infer a later transition from a button click.

## Security and lifecycle

Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure. Unknown dependencies trigger broader testing or hold. Preserve original claims, explanations and historical evidence.

Reject reuse, expose the missing dependency and revalidate from a complete observation.
