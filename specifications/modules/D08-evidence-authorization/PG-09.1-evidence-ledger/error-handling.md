# PG-09.1 · error and recovery

**Proposed diagnostic** — `EVIDENCE_KEY_CONFLICT`

Observed progression — verified receipt → appended → referenced.

## Failure to reproduce first

A conflicting payload under an existing ID is rejected without changing recorded bytes. 

Replay a trace three times and ingest an independent rerun once. Compare row count, IDs and stored bytes from a second read. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.

## Recovery sequence

1. Identify which part of the operation completed. Use append-only storage, a unique evaluation key and transactionally linked audit record. Keep global result separate from per-target applicability.
2. Retain the original bytes, reject the replacement and request a distinct upstream run or explicit correction.
3. Retry from a verified context. Return the original evidence ID on identical retry. Reject modified content. New run obtains a distinct ID while original bytes remain stable.
4. Rebuild the evidence list from raw trace receipts and compare IDs and original results. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
