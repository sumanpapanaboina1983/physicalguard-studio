# PG-02.3 · error and recovery

**Proposed diagnostic** — `PARENT_CONFLICT`

Observed progression — base locked → candidate created → review pending.

## Failure to reproduce first

Concurrent stale parent edit yields a conflict and refresh path. 

Submit concurrent edits to revision 7 then retry the winner after the head changes. Verify one child and no inherited site approval. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Constrain imports by schema, bytes and depth. Reject executable content and verify component ownership before joins or export.

## Recovery sequence

1. Identify which part of the operation completed. Keep branch pointer and immutable history in separate tables. Bind parent, candidate and request receipt within one transaction. Never clone approval fields.
2. Reopen the current parent and show changed fields. Require a fresh reviewed fork with a different operation key.
3. Retry from a verified context. The competing stale edit cannot overwrite the first. Identical retry returns the same child ID. Parent approval remains attached to the parent alone.
4. Compare v1 snapshot, passport and floor binding before and after fork. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
