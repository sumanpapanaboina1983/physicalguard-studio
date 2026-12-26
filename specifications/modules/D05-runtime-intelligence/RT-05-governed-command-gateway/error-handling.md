# RT-05 · error and recovery

**Proposed diagnostic** — `ACK_UNKNOWN`

Observed progression — reserved → sent → acknowledged → effect observed.

## Failure to reproduce first

Dropped acknowledgment shows unconfirmed status, never retries blindly or claims completion. 

Interrupt the acknowledgment after the simulated receiver commits. Retry the same request and confirm the receiver sees one command only. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.

## Recovery sequence

1. Identify which part of the operation completed. Persist ordered requested, sent, acknowledged and observed records. Preserve late replies for reconciliation with no automatic re-dispatch.
2. Show unconfirmed status and reconcile by command ID. Never resend on an ambiguous outcome.
3. Retry from a verified context. One outbound send. State remains unconfirmed until acknowledgment. Confirmation of physical effect still requires a separate observed event.
4. Compare transport spy and observed robot motion with the command log. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
