# PG-26 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-26-parallel-experiments.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Run branches X and Y with seed 17 and separate stores. Terminate X after tick 30, leaving Y active.
2. Compare categorical outcomes and peak worker counts with serial control. Compare Y to an isolated reference run. X remains incomplete and cannot release Y’s lease. Cleanup leaves zero workers.
3. Run the same inputs serially and with concurrent workers, force reverse completion order and terminate one branch midway. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Release the failed branch only. Preserve valid siblings and disallow a complete comparison until the failed branch is rerun.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-26/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
