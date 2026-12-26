# PG-26 · error and recovery

**Proposed diagnostic** — `BRANCH_FAILED`

Observed progression — branches created → leased → running → reconciled.

## Failure to reproduce first

Worker crash or cancellation releases only its own lease and cannot report pass. 

Run the same inputs serially and with concurrent workers, force reverse completion order and terminate one branch midway. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.

## Recovery sequence

1. Identify which part of the operation completed. Keep a branch-to-lease mapping plus an immutable terminal record. Reconcile callbacks using branch ID and generation. Never retry by overwriting a finished branch.
2. Release the failed branch only. Preserve valid siblings and disallow a complete comparison until the failed branch is rerun.
3. Retry from a verified context. Compare Y to an isolated reference run. X remains incomplete and cannot release Y’s lease. Cleanup leaves zero workers.
4. Compare categorical outcomes and peak worker counts with serial control. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
