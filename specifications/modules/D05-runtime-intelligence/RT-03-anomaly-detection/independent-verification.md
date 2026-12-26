# RT-03 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../RT-03-anomaly-detection.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Stream offsets 1.49, 1.50, 1.51 and 1.60 m against a strict 1.50 m threshold, then omit the next sample.
2. Check the first threshold crossing against an independent sample table. Open exactly once at the third sample. Retain the open incident through missing data. Report telemetry quality separately from alert state.
3. Drive 149, 150, 151 and 160 cm through the monitor in order and insert a telemetry gap after the first exceedance. Count incident and proposal creation separately. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Show unknown signal quality and preserve the prior incident. Require fresh measurements before resolving it.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/RT-03/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
