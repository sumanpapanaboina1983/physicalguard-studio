# PG-05.1 · Assurance knowledge graph · scope

## User and value

As the assurance engineer, I need to verify the following outcome before moving on.

> Selecting controller shows the complete chain to a release with source IDs.

**FR-F050-01** — Model component, capability, assumption, claim, control, scenario, evidence and decision with directed scoped edges and reverse index.

**BR-F050-01** — Reject dangling edges, incompatible types and unsupported dependency cycles.

## Walkthrough

1. Build controller → AS-04 → RT-2 → decision. Add an edge from decision back to the controller in the dependency relation.
2. Traversal visits each once. Reject the invalid cycle before commit. Confirm the existing valid path remains available through the linked list.
3. Add a descriptive reference back to an earlier claim and a separate dependency cycle. Reject the dependency cycle while preserving safe traversal of descriptive links.

Unknown dependencies trigger broader testing or hold. Preserve original claims, explanations and historical evidence. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Resolve endpoint versions in scope and validate required dependency edges for cycles using an iterative traversal. Exclude descriptive cross-links from dependency ordering. Store nodes by scope, kind, entity and revision. Store graph head with generation and edge-set digest. Never overwrite a graph referenced by an assessment. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-05.1-assurance-knowledge-graph.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
