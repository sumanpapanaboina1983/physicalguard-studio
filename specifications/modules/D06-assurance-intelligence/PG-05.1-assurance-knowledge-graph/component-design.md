# DependencyGraph · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Create versioned nodes for components, capabilities, assumptions, scenarios, proof and decision. Orient dependency edges from prerequisite to dependent. Maintain relation-specific type allowlists. |
| Core behavior | Resolve endpoint versions in scope and validate required dependency edges for cycles using an iterative traversal. Exclude descriptive cross-links from dependency ordering. |
| Result and integration | Publish immutable forward and reverse adjacency lists sorted by stable ID. Preserve the previous graph on any rejected edge. |
| Persistence or local state | Store nodes by scope, kind, entity and revision. Store graph head with generation and edge-set digest. Never overwrite a graph referenced by an assessment. |

Use these boundaries within `packages/assurance/src/DependencyGraph.ts`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F06](../../../modules/D00-foundation/D00-F06-domain-architecture/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-05.2](../../../modules/D06-assurance-intelligence/PG-05.2-assumption-registry/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**draft nodes → validated edges → indexed → published**

On `DEPENDENCY_CYCLE` stop at the last reliable state. Return the cycle path, preserve the previous graph and allow the author to repair the dependency. Do not infer a later transition from a button click.

## Security and lifecycle

Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure. Unknown dependencies trigger broader testing or hold. Preserve original claims, explanations and historical evidence.

Return the cycle path, preserve the previous graph and allow the author to repair the dependency.
