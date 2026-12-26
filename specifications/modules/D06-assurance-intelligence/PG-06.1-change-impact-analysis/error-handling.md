# PG-06.1 · error and recovery

**Proposed diagnostic** — `UNKNOWN_EDGE`

Observed progression — change identified → closure traversed → path report.

## Failure to reproduce first

Unknown edge condition propagates uncertainty and requests broad coverage. 

Construct a diamond with two paths to RT-2, then remove one edge and compare reverse traversal to the manually enumerated target set. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure.

## Recovery sequence

1. Identify which part of the operation completed. Index by source digest, target digest, graph and rule revision. Cap displayed path expansion, never silently truncate required dependencies.
2. Mark the uncertain branch, expand verification and refuse a narrower claim until the predicate is resolved.
3. Retry from a verified context. Deduplicate RT-2 while keeping both explanations. Broaden checks for the unknown path. Retain independent camera evidence only where applicability is proven.
4. Compare visited IDs against hand-labeled controller and unrelated-component changes. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
