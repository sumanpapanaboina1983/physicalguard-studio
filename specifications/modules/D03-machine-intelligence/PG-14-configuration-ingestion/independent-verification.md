# PG-14 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-14-configuration-ingestion.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Ingest source A event 42 three times, last with a different version. Ingest source B event 42 independently.
2. Compare CLI and UI outputs on a fixed manifest pair and verify retry counts. One A change and one impact computation. Quarantine conflicting A payload. B retains an independent event namespace.
3. Replay source A event 42 after the head changed, then send source B event 42. Confirm the two source namespaces do not share receipts. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Quarantine the changed payload and show its source reference to a reviewer. Never reuse a conflicting event key.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-14/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
