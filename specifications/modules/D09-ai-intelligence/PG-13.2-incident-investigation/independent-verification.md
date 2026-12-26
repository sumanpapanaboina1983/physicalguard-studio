# PG-13.2 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-13.2-incident-investigation.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Freeze an incident at the pause-request frame. Insert an acknowledgment five frames later and ask for current status at both cursors.
2. Compare answer timeline with the incident record at two cutoffs. Earlier answer cannot mention confirmed acknowledgment. Later answer cites its exact frame and still distinguishes observed recovery.
3. Generate a late-cursor summary then seek backwards to just before the request. Ensure neither the rendered text nor the next model request contains future acknowledgment. Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Discard the contaminated response, expire the cache entry and regenerate from the authorized prefix only.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-13.2/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
