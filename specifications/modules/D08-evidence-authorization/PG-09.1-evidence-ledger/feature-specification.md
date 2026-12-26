# PG-09.1 · Evidence ledger · scope

## User and value

As the release reviewer, I need to verify the following outcome before moving on.

> Replay and duplicate ingestion reference the same evidence, a genuinely new run creates a new ID.

**FR-F063-01** — Persist immutable trace digest, input versions, producer, trust class, original outcome and observation time. Index by session, machine and run.

**BR-F063-01** — A conflicting payload under an existing ID is rejected without changing recorded bytes.

## Walkthrough

1. Submit the same run and assertion twice. Change the verdict under the original key, then submit an independently executed run.
2. Return the original evidence ID on identical retry. Reject modified content. New run obtains a distinct ID while original bytes remain stable.
3. Replay a trace three times and ingest an independent rerun once. Compare row count, IDs and stored bytes from a second read.

Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Compare canonical bytes on retry. Identical content returns the original evidence ID. Conflicting content is a conflict, never an update. Use append-only storage, a unique evaluation key and transactionally linked audit record. Keep global result separate from per-target applicability. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-09.1-evidence-ledger.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
