# D00-F08 · error and recovery

**Proposed diagnostic** — `REQUIRED_JOB_MISSING`

Observed progression — checkout → tested → reviewed → promotable.

## Failure to reproduce first

A failing assertion or empty required suite blocks promotion. 

Simulate an empty report returned with exit zero and a required suite reported as skipped. Both must keep preview promotion closed. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.

## Recovery sequence

1. Identify which part of the operation completed. Associate reports with commit, lock digest, environment and attempt. A prior green report cannot replace a failed rerun.
2. Hold promotion. Rerun the complete required job for the current revision and keep the original failed report.
3. Retry from a verified context. Only the last may reach a preview gate. Inspect each result for exact commit, suite name, actual count and a redacted failure attachment.
4. Inspect the CI exit code on a deliberately failing temporary branch. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
