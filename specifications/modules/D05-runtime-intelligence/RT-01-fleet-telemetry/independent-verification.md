# RT-01 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../RT-01-fleet-telemetry.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Deliver Atlas samples 10, 12, 11, 12 with interleaved Relay sample 3. Reconnect with a new stream epoch.
2. Compare reduced positions with per-robot source streams including duplicates. Latest Atlas stays 12 before reconnection. Gap requires reconciliation. Relay remains 3. Require a fresh snapshot before trusting the new epoch.
3. Shuffle two robot streams with duplicate packets, a missing index and a fresh epoch. Compare active marker sequence to the per-stream reference. Require scope and role checks at the command boundary. No hardware publishing, automatic recovery or safety-rated emergency-stop claim.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Label the last reading stale, request a full authorized state and bind a fresh stream cursor.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/RT-01/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
