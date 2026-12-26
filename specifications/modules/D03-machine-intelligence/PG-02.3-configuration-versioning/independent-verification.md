# PG-02.3 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-02.3-configuration-versioning.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Send two different edits against head revision 7. After the first commits, submit the original request again with the same key.
2. Compare v1 snapshot, passport and floor binding before and after fork. The competing stale edit cannot overwrite the first. Identical retry returns the same child ID. Parent approval remains attached to the parent alone.
3. Submit concurrent edits to revision 7 then retry the winner after the head changes. Verify one child and no inherited site approval. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Reopen the current parent and show changed fields. Require a fresh reviewed fork with a different operation key.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-02.3/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
