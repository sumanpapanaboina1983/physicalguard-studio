# PG-03.3 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-03.3-capability-drift.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Compare 2 kg and 3 kg supported payloads under matched conditions. Repeat after changing site as well.
2. Compare changed set to labeled equal-scope and mixed-site examples. Report a bound change only in the matched run. Cross-site comparison identifies the confound and cannot independently assert a new capability.
3. Compare the same 2 kg to 3 kg observation under equivalent conditions, then change only the site. Confirm expanded becomes incomparable. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Display changed context dimensions and schedule matched observations before asserting a behavior gain.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-03.3/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
