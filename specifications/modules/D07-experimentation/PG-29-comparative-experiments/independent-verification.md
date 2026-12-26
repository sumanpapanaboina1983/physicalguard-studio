# PG-29 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-29-comparative-experiments.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Compare a 3-second violating variant to a 6-second compliant one with identical coverage, then omit one mandatory observation.
2. Recompute the feasible set directly from mandatory constraints and inspect exclusions. Only the compliant variant qualifies for ranking in the first pair. Incomplete comparisons display reasons and no preferred winner.
3. Remove one mandatory case from the fastest alternative. Verify the comparison becomes unavailable instead of promoting a partly measured candidate. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Withhold the recommendation and link the missing measurements for each affected variant.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/benchmarks/<revision>/PG-29/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
