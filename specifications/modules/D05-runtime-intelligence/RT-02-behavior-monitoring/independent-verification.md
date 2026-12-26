# RT-02 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../RT-02-behavior-monitoring.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Use a lane from (0,0) to (4,0) in metres. Measure (2,2), then (7,4), then replace the lane with a single point.
2. Use hand-computed line, bend, endpoint and degenerate examples. Expect distances 2 and 5 to the bounded segment. Degenerate lane returns unknown and supplies a reason to the monitor.
3. Use the three-four-five triangle beyond either end. A line-only implementation would incorrectly return four at the far endpoint. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Suppress deviation classification, identify the missing map frame or invalid route and wait for corrected geometry.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/RT-02/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
