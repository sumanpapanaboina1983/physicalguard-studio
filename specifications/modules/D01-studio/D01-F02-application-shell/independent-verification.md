# D01-F02 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D01-F02-application-shell.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Open EV-104 from the v2 comparison with a filter. Press Back twice, then Forward. Repeat after reset.
2. Check URL, focus, selection and row count before and after return. Before reset restore the originating filter, focus and version. After reset offer the new session without redisplaying old details.
3. Deep-link to EV-104, press Back while a detail read is delayed, then Forward. A late reply must never overwrite the visible selection. Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Clear inaccessible entity details and offer the nearest valid parent route. Restore focus to its heading.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/visual-verification/<revision>/D01-F02/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
