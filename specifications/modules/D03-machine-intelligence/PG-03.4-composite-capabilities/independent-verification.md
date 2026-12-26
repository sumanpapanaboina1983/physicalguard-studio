# PG-03.4 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-03.4-composite-capabilities.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Split the prerequisites for CAP-07 between two robots. Next supply the full ordered sequence on Atlas within one run.
2. Compare a positive trace to one with only the cargo removal event deleted. No composite finding across identities. Single-run match links every contributing event. Removing a middle event invalidates the derived observation.
3. Hold the primitive list constant while shuffling event order, changing one robot or extending the elapsed interval by one millisecond. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Clear partial progress, preserve the component events and restart from alignment in one run. A grasp alone does not prove removal.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-03.4/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
