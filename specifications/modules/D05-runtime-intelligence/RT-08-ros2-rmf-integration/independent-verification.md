# RT-08 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../RT-08-ros2-rmf-integration.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Use a recorded pose at (1,2) m with a known map translation of (3,0) m and zero rotation. Remove the frame mapping.
2. Replay the same recording through a reference transform and compare poses. First displays (4,2) with replay provenance. Second is quarantined. Inspect adapter configuration for zero publishers or control endpoints.
3. Replay recorded samples twice, remove the transform for one sample and inspect redraw, quarantine count and the absence of transport publishers. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Quarantine that sample, identify its source coordinate frame and replay only with a reviewed mapping.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/deployment-verification/<revision>/RT-08/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
