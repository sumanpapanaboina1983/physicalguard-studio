# PG-14 · error and recovery

**Proposed diagnostic** — `SOURCE_CONFLICT`

Observed progression — received → validated → accepted → impact queued.

## Failure to reproduce first

Conflicting reuse of an ID or stale source version is rejected and quarantined. 

Replay source A event 42 after the head changed, then send source B event 42. Confirm the two source namespaces do not share receipts. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.

## Recovery sequence

1. Identify which part of the operation completed. Commit the change receipt, candidate and durable outbox atomically. Deduplicate impact jobs by candidate revision. Do not log full supplier payloads.
2. Quarantine the changed payload and show its source reference to a reviewer. Never reuse a conflicting event key.
3. Retry from a verified context. One A change and one impact computation. Quarantine conflicting A payload. B retains an independent event namespace.
4. Compare CLI and UI outputs on a fixed manifest pair and verify retry counts. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
