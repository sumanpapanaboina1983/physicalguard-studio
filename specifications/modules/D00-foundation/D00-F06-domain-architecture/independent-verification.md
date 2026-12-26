# D00-F06 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D00-F06-domain-architecture.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Freeze input with missing site. Run the identical JSON through the domain package under Node and the Studio adapter with different wall clocks.
2. Replay a saved fixture from a clean process without network. Both return hold with the same missing-site reason and no side effects. Pass a valid site and compare the matched rule IDs too.
3. Change the process timezone, wall clock and property order. Compare normalized verdicts and run a dependency scan that fails on a browser import. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Remove browser or AWS imports from the core and move them to the calling adapter. Recheck the same normalized fixture in both runtimes.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/D00-F06/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
