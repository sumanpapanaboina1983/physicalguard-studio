# PG-22 · error and recovery

**Proposed diagnostic** — `INVALID_ZONE`

Observed progression — draft → validated → diff reviewed → snapshot saved.

## Failure to reproduce first

Negative zone size, off-map target or unknown asset prevents save and selects the invalid field. 

Edit only the site and reopen both snapshots in plan view. Confirm coordinates and digest of the earlier snapshot are unchanged. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.

## Recovery sequence

1. Identify which part of the operation completed. Index immutable snapshots by workspace and parent. Reuse the result for a repeated request key. A changed request under the same key conflicts.
2. Keep the unsaved draft, focus the offending dimension, recalculate bounds and require an explicit new save.
3. Retry from a verified context. First edit flags width with no new snapshot. Fixed input produces one new ID. Load both versions and confirm A’s geometry never changed.
4. Compare serialized before and after states and both plan renderings. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
