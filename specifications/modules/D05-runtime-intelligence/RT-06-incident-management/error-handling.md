# RT-06 · error and recovery

**Proposed diagnostic** — `INCIDENT_CONFLICT`

Observed progression — open → response recorded → recovered → follow-up due.

## Failure to reproduce first

A second mission or a replay cannot dismiss the original task. 

Open a separate episode on a second machine and replay the first recovery twice. Check task count and preserved independent episode state. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.

## Recovery sequence

1. Identify which part of the operation completed. Persist incident projection and unique verification task per incident and requirement. Keep original records when later missions run.
2. Refresh the episode timeline, resolve duplicate event IDs and retry only an uncommitted transition.
3. Retry from a verified context. Close only the first operational episode. Exactly one route-verification task remains for it. Second episode retains its original status.
4. Read incident history after a new mission and ensure original records persist. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
