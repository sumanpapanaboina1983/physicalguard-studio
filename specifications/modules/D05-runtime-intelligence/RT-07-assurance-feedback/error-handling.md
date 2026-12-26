# RT-07 · error and recovery

**Proposed diagnostic** — `PROOF_TOO_OLD`

Observed progression — follow-up due → evidence checked → assurance reassessed.

## Failure to reproduce first

A previous run, unrelated robot, failed test or aborted replay cannot close it. 

Submit valid evidence for another robot and a pre-incident pass. Neither can resolve this task. Confirm an independently rerun assessment after a valid follow-up. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.

## Recovery sequence

1. Identify which part of the operation completed. Link affected claim, incident receipt and validating evidence. Enforce one resolution per task version and retain any subsequent invalidations.
2. Keep the verification task open and offer the matched post-recovery route test.
3. Retry from a verified context. Only the last resolves the follow-up. Timeline retains the adverse finding and references the verifying run, with no retroactive deletion.
4. Compare claim status with independent evidence times and scope tuple. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
