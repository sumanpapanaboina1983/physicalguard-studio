# PG-15 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-15-additional-scenario-packs.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Use a pack with names colliding with the base scenario, first without rights metadata and then with namespaced IDs and permission records.
2. Run the original warehouse golden case before and after pack import. Reject incomplete pack atomically. Activate the repaired version in its own namespace. Remove it and compare base registry digests.
3. Activate a pack under a namespace, start a pinned experiment, disable the pack and verify base fixtures and old run replay remain available. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Delete the temporary namespace, list missing rights or assets and leave the previous pack pointer in force.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-15/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
