# RT-09 · error and recovery

**Proposed diagnostic** — `AUTO_SCOPE_EXPIRED`

Observed progression — disarmed → armed → triggered → disarmed.

## Failure to reproduce first

Missing evidence, AI-only advice, expired authorization or return command cannot trigger automation. 

Race two matching trigger events then expire authorization before the next episode. Require one simulated pause total and zero external calls. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.

## Recovery sequence

1. Identify which part of the operation completed. Record arming receipt, trigger key and gateway result. Keep arm state local to the simulated workspace and clear on generation change.
2. Disarm immediately, preserve the pending incident and require authorized operator review.
3. Retry from a verified context. At most one virtual pause via RT-05. Return and expired requests have no send. Record separate rejection reasons and disable the rule on reset.
4. Confirm zero external transports and no automatic recovery in negative cases. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
