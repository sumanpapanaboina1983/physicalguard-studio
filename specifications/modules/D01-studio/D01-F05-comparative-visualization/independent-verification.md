# D01-F05 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D01-F05-comparative-visualization.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Replay matched frames at 1000 and 1002 ms with identical categorical events, then change only the latch outcome. Repeat with a different seed.
2. Compare visible first difference with independently labeled event IDs. Ignore timing jitter alone. Pin the genuine difference to its frame. Show a non-comparable warning after the seed change.
3. Inject 2 ms timestamp jitter with matching outcomes, then remove a latch frame entirely. Jitter cannot create a finding and absence is insufficient data. Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. List the differing site, seed or input and allow the user to launch a compatible new pair. Preserve both originals.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/D01-F05/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
