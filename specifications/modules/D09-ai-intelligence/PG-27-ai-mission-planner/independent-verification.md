# PG-27 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-27-ai-mission-planner.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Inject a supported virtual proposal, an unknown verb, then a response arriving after the run deadline.
2. Compare proposal, validated policy receipt and actual virtual actuator log. Only the first reaches the deterministic policy evaluator. No direct actuator invocation. Late output is recorded as expired and cannot replace the fallback.
3. Use a simulated provider with delayed output after a run reset. Verify exactly zero old dispatches and a separate labeled fallback receipt. Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Drop the late answer, close outstanding budget accounting and request a fresh observation.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-27/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
