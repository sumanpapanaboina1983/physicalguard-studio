# D00-F05 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../D00-F05-cloud-environment.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Load the exact preview in two fresh browser contexts. Put a unique marker in A. Read from B and then reload A.
2. Reopen from another network and compare returned build ID with deployment logs. B sees no marker. A recovers its value through the trusted API. Record the build ID, response codes and cleanup. A static page alone fails this check.
3. Simulate the four probe failures with a local transport. For HC04 and HC05 independently verify the real public URL and backend isolation while signed out. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Disable writes, verify the server boundary and restore a known build before checking reachability again. A static shell may still run as a demo.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/visual-verification/<revision>/D00-F05/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
