# PG-22 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-22-mission-environment-editor.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Clone Warehouse A. Change site to B and set a zone width to −1 m. Correct the width and save twice using one request key.
2. Compare serialized before and after states and both plan renderings. First edit flags width with no new snapshot. Fixed input produces one new ID. Load both versions and confirm A’s geometry never changed.
3. Edit only the site and reopen both snapshots in plan view. Confirm coordinates and digest of the earlier snapshot are unchanged. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Keep the unsaved draft, focus the offending dimension, recalculate bounds and require an explicit new save.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-22/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
