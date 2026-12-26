# PG-06.3 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-06.3-incremental-assurance.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Compute a cold assessment, change a single component, then calculate incremental and uncached results. Corrupt one dependency version in cache.
2. Run independent cold traversal across permuted change sequences and compare decision reasons. Sorted required cases and reason sets match the cold calculation. Corruption forces recomputation or hold with no stale eligibility.
3. Run the same change sequence with and without a cache. Modify an evidence expiry without changing the controller, then corrupt a dependency digest. Reject cross-workspace edges before traversal. No UI filter may change the authoritative dependency closure.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Invalidate derived entries, use the cold path and investigate every missing required test before enabling reuse.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-06.3/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
