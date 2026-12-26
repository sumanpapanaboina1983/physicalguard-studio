# D00-F07 · error and recovery

**Proposed diagnostic** — `SESSION_EXPIRED`

Observed progression — guest → scoped → rotated or expired.

## Failure to reproduce first

Foreign record IDs, expired cookies and forged reviewer fields grant no data or decision. 

Observe the same operation in two browser contexts. Confirm the foreign response reveals neither ownership nor the existence of the record. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.

## Recovery sequence

1. Identify which part of the operation completed. Partition business keys by workspace and check membership in the query. Persist only a token digest and expiry. Redact headers from logs.
2. Drop private projections immediately. Recreate a guest namespace only after user confirmation and never automatically replay a previous write.
3. Retry from a verified context. Deny and record no success. Use A with an expired cookie and expect 401. A new guest session cannot inherit A’s data.
4. Inspect scoped store and audit after two concurrent browser sessions. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
