# D00-F03 · error and recovery

**Proposed diagnostic** — `WORKTREE_CHANGED`

Observed progression — inventory → stage → verify → install.

## Failure to reproduce first

A second initialization must leave edited source intact. 

Start from paths containing spaces. Compare the original and edited working tree after a second initialization and exercise both welcome actions. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.

## Recovery sequence

1. Identify which part of the operation completed. Track a baseline tree digest and six route names in the bootstrap report. Restore only this invocation’s newly created metadata on failure.
2. Keep local modifications and show conflicting paths. Regenerate metadata in a disposable copy and merge only reviewed differences.
3. Retry from a verified context. Neither pass replaces the comment. Compare counts of shell nodes and scripts against the original, then launch without AWS environment variables.
4. Diff vendor bytes and count six original routes on clean clone. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
