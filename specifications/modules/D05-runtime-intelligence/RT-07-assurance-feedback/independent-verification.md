# RT-07 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../RT-07-assurance-feedback.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Attach an M-001 pass from before the incident, a newer pass from another robot, then a fresh matching pass.
2. Compare claim status with independent evidence times and scope tuple. Only the last resolves the follow-up. Timeline retains the adverse finding and references the verifying run, with no retroactive deletion.
3. Submit valid evidence for another robot and a pre-incident pass. Neither can resolve this task. Confirm an independently rerun assessment after a valid follow-up. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Keep the verification task open and offer the matched post-recovery route test.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/RT-07/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
