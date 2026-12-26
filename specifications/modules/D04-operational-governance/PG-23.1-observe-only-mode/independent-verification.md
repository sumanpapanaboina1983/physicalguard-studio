# PG-23.1 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-23.1-observe-only-mode.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Run a restricted proposal twice under sandbox observation. Replay its request with scope set to operational floor.
2. Read proposed, evaluated and executed sequences and inspect gate eligibility. Record distinct policy and observed outcomes only in the sandbox. Reject the floor request before dispatch. Neither trace may satisfy the enforcement check.
3. Submit the identical denied action to an isolated worker and a floor context. Verify the first yields a labeled observation and the second has zero dispatches. Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Reject before actuator invocation. Offer a separate isolated run with an explicit discovery label.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-23.1/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
