# PG-05.1 · error and recovery

**Proposed diagnostic** — `DEPENDENCY_CYCLE`

Observed progression — draft nodes → validated edges → indexed → published.

## Failure to reproduce first

Reject dangling edges, incompatible types and unsupported dependency cycles. 

Add a descriptive reference back to an earlier claim and a separate dependency cycle. Reject the dependency cycle while preserving safe traversal of descriptive links. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure.

## Recovery sequence

1. Identify which part of the operation completed. Store nodes by scope, kind, entity and revision. Store graph head with generation and edge-set digest. Never overwrite a graph referenced by an assessment.
2. Return the cycle path, preserve the previous graph and allow the author to repair the dependency.
3. Retry from a verified context. Traversal visits each once. Reject the invalid cycle before commit. Confirm the existing valid path remains available through the linked list.
4. Compare forward and reverse reachability with a manually enumerated graph. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
