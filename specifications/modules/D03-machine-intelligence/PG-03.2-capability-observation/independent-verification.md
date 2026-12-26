# PG-03.2 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-03.2-capability-observation.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Supply a proposed latch action at frame 20, a denied outcome at 21 and no state change. Replay with an observed opening in a new run.
2. Independently step through observed latch transitions on the trace. First run has no opening claim. Second links the claim to the exact changed frame, robot and scope. Re-reading the same frame creates no duplicates.
3. Change only a controller success flag while replaying the same closed frames, then inject a real closed-to-open transition and compare findings. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Flag a coverage gap and request the specific run segment. No new claim may be inferred.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-03.2/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
