# PG-21 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-21-robot-controllers.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Start both versions one step before RS-1 under the same seed. Record proposals before enforcement, then invalidate the last sensor timestamp.
2. Compare proposals to declared action schema without reading final controller success. Expose differing controller behavior without changing policy. An invalid sensor input must yield a diagnostic without a simulated action.
3. Swap v1 and v2 under the same world snapshot. Match proposed motions to the controller contract, then deny both in a fake interceptor and require zero sends. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Discard the intent and request a current frame. Never extrapolate a command from stale position.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-21/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
