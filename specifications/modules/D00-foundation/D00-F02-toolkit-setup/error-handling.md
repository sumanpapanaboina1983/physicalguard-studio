# D00-F02 · error and recovery

**Proposed diagnostic** — `SKILL_NOT_DISCOVERED`

Observed progression — CLI verified → installed → discovered → usage linked.

## Failure to reproduce first

Installation alone or a screenshot with credentials cannot satisfy usage. 

Have another reader find the exact changed file using the recorded session. Repeat against the adjacent commit and require a mismatch. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.

## Recovery sequence

1. Identify which part of the operation completed. Index sanitized installation and use under different artifact references for HC02 and HC03. Keep raw proof out of Git.
2. Inspect the active CLI and session, restart Claude Code, then capture a genuine matching invocation. Never reconstruct proof from memory.
3. Retry from a verified context. Both sets remain incomplete. Provide a sanitized invocation for the same change and have the reviewer reproduce skill discovery independently.
4. Match the preserved invocation to the repository diff and installation transcript. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
