# D00-F09 · error and recovery

**Proposed diagnostic** — `ALLOWANCE_UNKNOWN`

Observed progression — requested → reserved → settled or released.

## Failure to reproduce first

Unknown allowance or concurrent exhaustion denies paid paths without losing the local demo. 

Race two independent callers for the last unit, retry the winning key and reconcile a delayed provider receipt without double counting. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.

## Recovery sequence

1. Identify which part of the operation completed. Create a per-period counter and reservation journal with unique operation key. Hold uncertain provider charges for reconciliation rather than freeing on timeout.
2. Disable optional cloud work, retain uncertain reservations and reconcile actual provider usage before reopening.
3. Retry from a verified context. At most one reservation commits. Retrying the winner does not spend again. Confirm the local lab opens with the remote path disabled.
4. Reconcile metered events with billing records, indicating lag and credits. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
