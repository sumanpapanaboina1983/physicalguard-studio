# D00-F01 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D00-F01-hackathon-compliance.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Use the 11 HC rows with one declared category. Remove HC03 and duplicate HC02.
2. Compare tracker manually with the current submission form. Report both IDs even if the count remains 11. Restore HC03 as pending and retain the blocker until a reviewer checks genuine use.
3. Compare a five-person dry run with a six-person one, then change a valid category to an unlisted tag without changing the count. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Return changed controls to pending, archive the dated prior reading and recheck the live entry form.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/hackathon-compliance/<revision>/D00-F01/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
