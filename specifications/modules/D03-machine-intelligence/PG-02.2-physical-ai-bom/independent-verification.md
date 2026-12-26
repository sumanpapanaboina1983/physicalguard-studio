# PG-02.2 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-02.2-physical-ai-bom.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Serialize a two-component manifest, permute component order and import. Then give component B a dependency on nonexistent C.
2. Independently validate the exported object and compare canonical components. Order-independent digest is stable. Dangling reference identifies B and C. Last valid manifest and active pointer remain unchanged.
3. Round-trip two manifests with reversed keys and equivalent components. Change only one version and require the digest to change. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Report the owning and referenced component IDs. Correct the source and stage a complete reimport.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-02.2/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
