# QualityPipeline · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Pin toolchain and dependency lock, use immutable installs and verify the tested commit equals the source revision. Treat missing suite reports as failed checks. |
| Core behavior | Run offline, feature, regression and browser suites as independent jobs with least privilege. Parse machine-readable counts and exit statuses even if another job fails. |
| Result and integration | Evaluate promotion from required job results for the same commit. Publish sanitized reports only. Untrusted changes must never receive deployment credentials. |
| Persistence or local state | Associate reports with commit, lock digest, environment and attempt. A prior green report cannot replace a failed rerun. |

Use these boundaries within `.github/workflows/verify.yml and tools/check.mjs`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F03](../../../modules/D00-foundation/D00-F03-project-scaffolding/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-17.1](../../../modules/D10-product-assurance/PG-17.1-integrated-testing/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**checkout → tested → reviewed → promotable**

On `REQUIRED_JOB_MISSING` stop at the last reliable state. Hold promotion. Rerun the complete required job for the current revision and keep the original failed report. Do not infer a later transition from a button click.

## Security and lifecycle

Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing. Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target.

Hold promotion. Rerun the complete required job for the current revision and keep the original failed report.
