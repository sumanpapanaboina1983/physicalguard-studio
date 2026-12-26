# D04-F06 · error and recovery

**Proposed diagnostic** — `POLICY_CONFLICT`

Observed progression — draft validated → head locked → new version published.

## Failure to reproduce first

Concurrent publish against the same head succeeds once and returns one conflict. 

Run two publishers against the same base revision. Require exactly one success and verify new assessments use the winning digest. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Resolve the principal from the server. Allow only supported declarative predicates. Never evaluate arbitrary user expressions.

## Recovery sequence

1. Identify which part of the operation completed. Unique version per workspace and scope. Store prior pointer, content digest and publish actor. Never rewrite historical rule IDs.
2. Compare the current published head to the draft. Rebase explicitly and review changed outcomes before resubmission.
3. Retry from a verified context. One publish wins and one conflicts. Restoration appends a new revision, preserves history and forces dependent assessments to recheck.
4. Inspect transaction event count and replay the prior version independently. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
