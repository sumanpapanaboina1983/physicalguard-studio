# D00-F02 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D00-F02-toolkit-setup.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Give the reviewer an install transcript and a diff without an invocation. Add an invocation pointing to another commit.
2. Match the preserved invocation to the repository diff and installation transcript. Both sets remain incomplete. Provide a sanitized invocation for the same change and have the reviewer reproduce skill discovery independently.
3. Have another reader find the exact changed file using the recorded session. Repeat against the adjacent commit and require a mismatch. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Inspect the active CLI and session, restart Claude Code, then capture a genuine matching invocation. Never reconstruct proof from memory.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/hackathon-compliance/<revision>/D00-F02/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
