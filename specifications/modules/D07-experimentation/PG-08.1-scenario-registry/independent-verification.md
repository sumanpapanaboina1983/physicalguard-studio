# PG-08.1 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-08.1-scenario-registry.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Publish two versions of a controlled-access scenario, both referencing AS-04. Query the older pinned version then try adding it a second time.
2. Compare exported IDs with the reviewed scenario inventory and identify uncovered claims. The historical query remains stable. Reject the duplicate. Current catalog lists the intended active version and all mandatory assumptions.
3. Query AS-04, attempt an unsupported duplicate and open an older revision. Verify the prior expected outcomes did not change. Restrict run references and artifact reads to the workspace. Model output, UI state and expected labels cannot masquerade as telemetry.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Keep the active catalog unchanged and require a unique version for revised scenario content.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-08.1/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
