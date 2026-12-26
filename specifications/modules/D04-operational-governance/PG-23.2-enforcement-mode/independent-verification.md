# PG-23.2 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-23.2-enforcement-mode.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Intercept the restricted proposal with CTRL-03 active. Remove the control between planning and dispatch on a second run. Then execute an allowed parcel case.
2. Compare independent actuator spy count with proposals and post-step state. Zero latch dispatches in both negative runs. Held on stale context. Exactly one independently observed ordinary delivery for the allowed case.
3. Remove CTRL-03 between proposal and commit. Count actuator calls and observed stock movement, then run an ordinary allowed delivery as the control. Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Do not issue the old command. Resolve bindings and require a new proposal with a fresh observation.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-23.2/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
