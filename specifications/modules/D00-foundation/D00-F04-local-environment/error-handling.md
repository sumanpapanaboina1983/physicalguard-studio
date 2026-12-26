# D00-F04 · error and recovery

**Proposed diagnostic** — `SEED_INTERRUPTED`

Observed progression — empty → seeded → active → generation rotated.

## Failure to reproduce first

Resetting one workspace never deletes another workspace or cloud data. 

Force a reseed failure halfway through and inspect the old generation from a new client. Confirm a concurrent second namespace never changes. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.

## Recovery sequence

1. Identify which part of the operation completed. Key fixtures by namespace, generation and record ID. Keep seed data immutable and never use a cloud connection in the reset path.
2. Abort the partial transaction, preserve the previous workspace, and retry with the same signed seed revision or verified local digest.
3. Retry from a verified context. Reject the old generation, preserve B byte for byte and show A the two seed machines with no v2 approval.
4. Read both scopes directly after restart and compare with seed manifest. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
