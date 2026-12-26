# PG-08.2 · error and recovery

**Proposed diagnostic** — `SUITE_INCOMPLETE`

Observed progression — queued → executing → reconciling → terminal.

## Failure to reproduce first

Cancelling mid-suite preserves finished evidence and excludes pending items from passes. 

Interrupt a mixed suite after the first completed job. Reconnect and reconcile every requested ID including unstarted and aborted cases. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.

## Recovery sequence

1. Identify which part of the operation completed. Store suite header, job attempts and terminal trace references separately. Retry creates a new attempt and never silently replaces accepted evidence.
2. Keep completed case receipts, list missing IDs and create a new bounded attempt for unresolved work.
3. Retry from a verified context. One terminal result and one unfinished case. Overall incomplete. No pass inferred for interrupted work. Retry under a new run ID.
4. Reconcile requested IDs against completed, failed and cancelled jobs. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
