# RT-04 · error and recovery

**Proposed diagnostic** — `PROPOSAL_EXPIRED`

Observed progression — suggested → reviewed → approved or rejected or expired.

## Failure to reproduce first

Rejected or expired pause creates no authorization. Edge stop remains an independent event. 

Advance the fake clock from one millisecond before expiration to equality between dialog open and confirm. Confirm no valid authorization survives. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.

## Recovery sequence

1. Identify which part of the operation completed. Persist proposal lifecycle and immutable reviewer receipt. Enforce one final decision per proposal revision with an idempotent retry key.
2. Close the old decision opportunity, refresh the incident and create a new proposal if still appropriate.
3. Retry from a verified context. Only the first can produce a valid authorization. The others preserve decision and time with no dispatch token. Local protective action remains independent.
4. Compare event order with the expected state machine and audit actor. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
