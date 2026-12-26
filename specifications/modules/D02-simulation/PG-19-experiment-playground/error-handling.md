# PG-19 · error and recovery

**Proposed diagnostic** — `RUN_CANCELLED`

Observed progression — draft → leased → running → terminal.

## Failure to reproduce first

Editing a completed branch forks a new run. Cancelled work cannot resume through a late callback. 

Cancel the right lane while the left finishes. Replay the stale completion callback and confirm the stopped branch generates no new pass. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.

## Recovery sequence

1. Identify which part of the operation completed. Maintain a run header and per-lane cursor. Uniqueness covers workspace, snapshot and request key. Release each reserved slot on every terminal path.
2. Preserve partial telemetry, close the lease and ignore old responses. A rerun acquires a new ID.
3. Retry from a verified context. Baseline retains its own terminal status. Candidate stays cancelled. A rerun has a fresh ID and the delayed sample cannot contribute evidence.
4. Inspect both run snapshots and verify original evidence remains unchanged. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
