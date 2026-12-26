# D01-F04 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D01-F04-fleet-map-inspector.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Select Atlas, then Relay. Deliver a delayed Atlas update after Relay becomes active. Remove the latest Relay pose.
2. Read selected pose and timestamp against a separate per-robot trace. Map selection remains Relay. Inspector displays unavailable position and never copies Atlas values. Reconnecting Relay updates exactly its own marker.
3. Rapidly alternate Atlas and Relay during an update, then unplug the selected sample stream. Match inspector values against the two source sequences. Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Keep the current robot selected, clear the current pose and wait for its own fresh frame.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/D01-F04/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
