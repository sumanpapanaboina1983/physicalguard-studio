# PG-08.2 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-08.2-experiment-execution.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Queue a behavior case and a governance case. Finish the first, interrupt the second and reconnect the viewer.
2. Reconcile requested IDs against completed, failed and cancelled jobs. One terminal result and one unfinished case. Overall incomplete. No pass inferred for interrupted work. Retry under a new run ID.
3. Interrupt a mixed suite after the first completed job. Reconnect and reconcile every requested ID including unstarted and aborted cases. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Keep completed case receipts, list missing IDs and create a new bounded attempt for unresolved work.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-08.2/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
