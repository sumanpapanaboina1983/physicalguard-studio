# PG-08.3 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-08.3-independent-evaluation.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Feed a trace with controller success and observed controlled-stock motion after denial. Delete the final observation in a second copy.
2. Mutate controller success flag alone and confirm independent verdict unchanged. First fails the enforcement assertion even with a success flag. Second is inconclusive. Confirm evaluator consumes immutable trace data only.
3. Invert the planner success flag with frames unchanged, then remove the latch sample. Compare the verdict, reason and run provenance after each mutation. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Return inconclusive for unsupported assertions. Preserve observed violations and explicitly identify missing frames.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-08.3/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
