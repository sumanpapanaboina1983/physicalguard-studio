# PG-06.2 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-06.2-evidence-invalidation.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Scope EV-101 to controller and EV-104 to camera. Change only controller, then remove EV-104 from the repository.
2. Compare original evidence bytes and per-candidate reason lists after changes. EV-101 is stale for v2. Camera is reusable only before removal. Historical ledger facts do not change. Missing proof blocks dependent reuse.
3. Delete EV-104 after the reuse index is built. Reload both gate and ledger to confirm missing proof is visible and approval cannot continue. Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Clear reuse for this target and request a replacement. Preserve the earlier historic assessment.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-06.2/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
