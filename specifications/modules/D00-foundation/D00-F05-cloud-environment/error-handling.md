# D00-F05 · error and recovery

**Proposed diagnostic** — `PREVIEW_UNTRUSTED`

Observed progression — reviewed plan → preview → verified → promotable.

## Failure to reproduce first

A host without trusted transaction support blocks authorization rollout even when static hosting works. 

Simulate the four probe failures with a local transport. For HC04 and HC05 independently verify the real public URL and backend isolation while signed out. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.

## Recovery sequence

1. Identify which part of the operation completed. Record preview revision, region, plan, migration and rollback reference privately. Run the seed migration twice against disposable data before promoting.
2. Disable writes, verify the server boundary and restore a known build before checking reachability again. A static shell may still run as a demo.
3. Retry from a verified context. B sees no marker. A recovers its value through the trusted API. Record the build ID, response codes and cleanup. A static page alone fails this check.
4. Reopen from another network and compare returned build ID with deployment logs. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
