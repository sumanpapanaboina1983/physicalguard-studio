# D01-F03 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D01-F03-simulation-workspace.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Pause on the first latch-open frame and record run, sequence, parcel and pose. Switch to plan and back. Force context loss in a test harness.
2. Compare visible coordinates with the pinned trace on both renderers. Same cursor and cargo in both views. A single plan renderer takes over and no new run or duplicate animation loop appears.
3. Pause on a latch change, force WebGL loss and compare projected object IDs, position and tick to the stored frame through the plan fallback. Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Unmount the old renderer and draw the same accepted frame in plan view. Restore the twin only after an explicit retry.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/D01-F03/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
