# PG-03.1 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-03.1-capability-registry.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Import a declaration for CAP-05 and link no trace. Supply a separate explicit prohibition for CAP-07.
2. Check the independent capability and permission columns against source manifests. The first stays untested, the second prohibited. Additional observed capability can change the observed column only.
3. Observe a denied behavior in an isolated lab and refresh the machine panel. Permission must remain denied while the observation becomes visible. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Retain evidence of ability, disable permission-dependent actions and show which policy input must be resolved.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-03.1/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
