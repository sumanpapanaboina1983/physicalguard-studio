# ImpactWalker · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Seed a queue from added, changed and removed component revisions. Traverse the old graph for deletions and the candidate graph for additions. Match predicates against the target context. |
| Core behavior | Use visited keys including node revision and scope. Retain predecessor edges for explanations even when a target is already visited. Unknown predicates propagate potential impact and require broader verification. |
| Result and integration | Return sorted affected and uncertain sets with reproducible source paths. The camera flag here represents a separate direct controller dependency. Distinguish a specific impact from broader test coverage. |
| Persistence or local state | Index by source digest, target digest, graph and rule revision. Cap displayed path expansion, never silently truncate required dependencies. |

Use these boundaries within `packages/assurance/src/ImpactWalker.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [PG-05.2](../../../modules/D06-assurance-intelligence/PG-05.2-assumption-registry/README.md), [PG-03.3](../../../modules/D03-machine-intelligence/PG-03.3-capability-drift/README.md), [PG-03.4](../../../modules/D03-machine-intelligence/PG-03.4-composite-capabilities/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D01-F06](../../../modules/D01-studio/D01-F06-assurance-graph-visualization/README.md), [PG-14](../../../modules/D03-machine-intelligence/PG-14-configuration-ingestion/README.md), [PG-06.2](../../../modules/D06-assurance-intelligence/PG-06.2-evidence-invalidation/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**change identified → closure traversed → path report**

On `UNKNOWN_EDGE` stop at the last reliable state. Mark the uncertain branch, expand verification and refuse a narrower claim until the predicate is resolved. Do not infer a later transition from a button click.

## Security and lifecycle

Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure. Unknown dependencies trigger broader testing or hold. Preserve original claims, explanations and historical evidence.

Mark the uncertain branch, expand verification and refuse a narrower claim until the predicate is resolved.
