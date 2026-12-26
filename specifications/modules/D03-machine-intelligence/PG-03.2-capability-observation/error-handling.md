# PG-03.2 · error and recovery

**Proposed diagnostic** — `FRAME_MISSING`

Observed progression — frames validated → predicate matched → finding linked.

## Failure to reproduce first

A proposed action without effect, or a missing frame, cannot establish success. 

Change only a controller success flag while replaying the same closed frames, then inject a real closed-to-open transition and compare findings. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.

## Recovery sequence

1. Identify which part of the operation completed. Insert unique finding per run, predicate revision, subject and frame pair. Preserve both source frame IDs and uncertainty.
2. Flag a coverage gap and request the specific run segment. No new claim may be inferred.
3. Retry from a verified context. First run has no opening claim. Second links the claim to the exact changed frame, robot and scope. Re-reading the same frame creates no duplicates.
4. Independently step through observed latch transitions on the trace. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
