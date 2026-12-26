# PG-16 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-16-benchmarking.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Use four passing reference cases A–D. Mark B and D affected. Select B and D, then select B alone with the same gate.
2. Recalculate set differences and timing medians from raw exports without selector logic. First yields 2 of 4 and 50% fewer selected cases on this synthetic input. Second reports D missing and suppresses reduction. Do not promote fixture ratios to measured benefit.
3. Force a missing affected passing case while both releases are held. Confirm the claim of reduction is suppressed despite identical gate status. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Suppress reduction, link the missed IDs and correct the selector. Rerun both branches with identical verified inputs.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/benchmarks/<revision>/PG-16/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
