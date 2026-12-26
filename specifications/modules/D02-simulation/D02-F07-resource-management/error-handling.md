# D02-F07 · error and recovery

**Proposed diagnostic** — `LEASE_EXPIRED`

Observed progression — queued → leased → released or expired.

## Failure to reproduce first

Worker crash marks run incomplete and releases its lease, never transfers state to the next run. 

Use a two-slot pool with a third waiting job. Deliver crash and timeout for the same holder and check the waiting job starts only once. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.

## Recovery sequence

1. Identify which part of the operation completed. Maintain active IDs, generation, expiry, bytes and wait order in a supervisor. Reconcile leaked leases on worker exit and refuse requests over the total byte budget.
2. Terminate the specific worker, reclaim its byte allocation once and admit the next eligible request.
3. Retry from a verified context. C acquires one slot, A keeps its state and peak active count stays at two. Terminating all work returns lease count to zero.
4. Measure live worker count and retained buffers after repeated resets. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
