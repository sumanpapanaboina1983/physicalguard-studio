# PG-18.1 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-18.1-deployment-verification.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Use a clean signed-out profile on the public candidate. Load a worker, persist a scoped run, reload, then test a controlled preview with its worker asset omitted.
2. Repeat from an independent network and inspect application build stamp. Verify exact submitted revision and stored run. Reject the broken preview even when the root returns 200. Do not disrupt the public deployment.
3. Check the candidate from an independent network and repeat the cold-start flow after inactivity. Confirm rendered source labeling as well as asset responses. Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Escalate the failed URL, check backend readiness and restore the approved revision before retesting in a new profile.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/deployment-verification/<revision>/PG-18.1/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
