# D01-F02 · error and recovery

**Proposed diagnostic** — `STALE_LINK`

Observed progression — parsed → authorized → resolved → focused.

## Failure to reproduce first

An invalid deep link or expired scope offers safe restart without showing stale data. 

Deep-link to EV-104, press Back while a detail read is delayed, then Forward. A late reply must never overwrite the visible selection. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently.

## Recovery sequence

1. Identify which part of the operation completed. Use browser history for navigation descriptors and ephemeral workspace state for filters. Reset invalidates earlier restoration entries.
2. Clear inaccessible entity details and offer the nearest valid parent route. Restore focus to its heading.
3. Retry from a verified context. Before reset restore the originating filter, focus and version. After reset offer the new session without redisplaying old details.
4. Check URL, focus, selection and row count before and after return. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
