# PG-04.3 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-04.3-policy-simulation.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Test one candidate in test scope and floor scope. Toggle a hypothetical authorization on and off. Reload actual controls.
2. Compare decision trace to stored rule version and count mutations before and after. Show the different matching predicates. Compare stored versions, passport count and control bindings before and after. No mutation is allowed.
3. Change the hypothetical grant in Lab, switch to floor then inspect CTRL-03 and current decision fingerprint from another session. Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Reload the base version and clear hypothetical grants before showing an updated trace.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-04.3/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
