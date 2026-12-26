# PG-28 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-28-learned-controller.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Load a licensed fixture with known shape and expected action range. Repeat with one missing observation dimension and a non-finite model output.
2. Compare output to a trusted reference tensor and confirm no direct dispatch. Check tolerance against a separately saved reference. Invalid variants disable the adapter. Show actual fallback source and record zero model-driven dispatches.
3. Compare a valid small deterministic reference with a truncated tensor and a decoder returning NaN. A failure cannot dispatch through an unvalidated fallback. Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Disable inference for this model revision and use a clearly labeled non-learned option only on request.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-28/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
