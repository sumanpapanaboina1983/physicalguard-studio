# PG-02.4 · error and recovery

**Proposed diagnostic** — `INCOMPLETE_METADATA`

Observed progression — manifests resolved → compared → change set.

## Failure to reproduce first

Absent metadata is flagged unknown instead of certifying unchanged. 

Reorder all components, then change only the manipulation controller and remove a distinct dependency. Compare buckets with a hand-labeled union. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.

## Recovery sequence

1. Identify which part of the operation completed. Store optional immutable comparison keyed by both manifest digests and diff algorithm version. Never patch source manifests while comparing.
2. Mark the affected path unknown and request a complete manifest. Keep the original diff reproducible.
3. Retry from a verified context. One version change in the first diff. Missing metadata is unknown in the second. Verify no spurious added or removed components.
4. Compare against a manually labeled two-version fixture. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
