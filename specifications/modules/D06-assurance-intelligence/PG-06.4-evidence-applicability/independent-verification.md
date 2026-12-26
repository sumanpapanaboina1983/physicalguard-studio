# PG-06.4 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-06.4-evidence-applicability.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Use identical camera fingerprints at expiry minus 1 ms and at expiry. Repeat with missing fingerprint and a valid earlier timestamp.
2. Hand-label a cross-product of same, changed, missing and expired dimensions. Only the first is applicable. Provide independent expiry and identity reasons and keep the original passed result visible in all three cases.
3. Change a controller irrelevant to the camera test and then change the camera itself. Compare both answers to a manually enumerated dependency set. Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Reject reuse, expose the missing dependency and revalidate from a complete observation.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-06.4/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
