# PG-06.3 · error and recovery

**Proposed diagnostic** — `CACHE_DISAGREEMENT`

Observed progression — cache checked → closure refreshed → decision compared.

## Failure to reproduce first

Unknown dependency, mismatched version or corrupted cache forces full computation or hold. 

Run the same change sequence with and without a cache. Modify an evidence expiry without changing the controller, then corrupt a dependency digest. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure.

## Recovery sequence

1. Identify which part of the operation completed. Save derived cache entries with their input digests and next expiry. Atomically replace a complete generation. Never trust a partially written cache.
2. Invalidate derived entries, use the cold path and investigate every missing required test before enabling reuse.
3. Retry from a verified context. Sorted required cases and reason sets match the cold calculation. Corruption forces recomputation or hold with no stale eligibility.
4. Run independent cold traversal across permuted change sequences and compare decision reasons. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
