# PG-24 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-24-simulation-trace-replay.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Cut an M-001 recording before delivery. Seek beyond its final frame five times, then return to frame zero.
2. Read stored terminal sequence, count controller calls during replay and compare evidence counts. Clamp to the cutoff. Show inconclusive in the timeline and result strip. Assert zero execution calls and unchanged evidence count throughout.
3. Run the existing interrupted replay regression. Seek repeatedly past the stop and inspect controller spy, evidence count and latest displayed event. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Display the last contiguous point and an inconclusive outcome. Do not fill missing frames with scripted motion.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-24/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
