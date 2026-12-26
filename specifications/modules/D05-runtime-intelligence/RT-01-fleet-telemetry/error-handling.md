# RT-01 · error and recovery

**Proposed diagnostic** — `EPOCH_CHANGED`

Observed progression — connected → synchronized → degraded → resynchronized.

## Failure to reproduce first

Out-of-order or stale packets cannot rewind current state. Reconnect obtains a fresh snapshot. 

Shuffle two robot streams with duplicate packets, a missing index and a fresh epoch. Compare active marker sequence to the per-stream reference. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.

## Recovery sequence

1. Identify which part of the operation completed. Keep a bounded recent-sample buffer and per-stream checkpoints. Do not write every animation frame to cloud storage.
2. Label the last reading stale, request a full authorized state and bind a fresh stream cursor.
3. Retry from a verified context. Latest Atlas stays 12 before reconnection. Gap requires reconciliation. Relay remains 3. Require a fresh snapshot before trusting the new epoch.
4. Compare reduced positions with per-robot source streams including duplicates. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
