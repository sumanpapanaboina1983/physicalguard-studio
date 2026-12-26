# PG-19 · independent sign-off

**Do not derive expectations by calling the implementation twice.** Start from the [original brief](../PG-19-experiment-playground.md) and the [acceptance table](acceptance-criteria.md).

1. Recreate scope in a fresh session or clean process. Run two M-002 branches from seed 17. Cancel the candidate as its final observation is queued. Let baseline finish.
2. Inspect both run snapshots and verify original evidence remains unchanged. Baseline retains its own terminal status. Candidate stays cancelled. A rerun has a fresh ID and the delayed sample cannot contribute evidence.
3. Cancel the right lane while the left finishes. Replay the stale completion callback and confirm the stopped branch generates no new pass. Check input size, object counts, world bounds and asset licenses. Accept only reviewed model sources. Treat browser observations as untrusted.
4. Verify the negative case cannot be bypassed with a repeated request or stale result. Preserve partial telemetry, close the lease and ignore old responses. A rerun acquires a new ID.

Store the filled [report template](../../../templates/verification-report-template.md) and the six verdicts in `evidence/feature-verification/<revision>/PG-19/`. Record exact commands, revision, environment, input source, observed output and a redacted artifact. Keep unsupported integrations pending. Escalate any disagreement with an expected result for independent review before changing it. [Release gates](../../../acceptance/release-quality-gates.md)
