# IncrementalResolver · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Fingerprint rule, scenario, graph, context and evidence versions. Locate every reversed dependency of changed inputs and include time-sensitive expirations even without a version change. |
| Core behavior | Recompute the transitive affected closure, reuse only proven independent nodes and union mandatory invariants. Coverage uncertainty forces an exhaustive evaluation. |
| Result and integration | If the cold path is unavailable return hold. Compare incremental and cold outcomes in verification and disable reuse on disagreement. A cold run cannot cure missing proof by itself. |
| Persistence or local state | Save derived cache entries with their input digests and next expiry. Atomically replace a complete generation. Never trust a partially written cache. |

Use these boundaries within `packages/assurance/src/IncrementalResolver.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-06.2](../../../modules/D06-assurance-intelligence/PG-06.2-evidence-invalidation/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-08.4](../../../modules/D07-experimentation/PG-08.4-targeted-regression/README.md), [PG-10.1](../../../modules/D08-evidence-authorization/PG-10.1-release-gate/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**cache checked → closure refreshed → decision compared**

On `CACHE_DISAGREEMENT` stop at the last reliable state. Invalidate derived entries, use the cold path and investigate every missing required test before enabling reuse. Do not infer a later transition from a button click.

## Security and lifecycle

Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure. Unknown dependencies trigger broader testing or hold. Preserve original claims, explanations and historical evidence.

Invalidate derived entries, use the cold path and investigate every missing required test before enabling reuse.
