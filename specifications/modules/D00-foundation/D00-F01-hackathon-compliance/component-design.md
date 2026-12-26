# SubmissionRegister · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Enumerate HC01 through HC11 independently of the supplied row count. Treat category names as a distinct set checked against the official list, disallow duplicate form fields. |
| Core behavior | Check the team size and the private rights attestation. Produce all blockers, display team, category, rights first in that order. Here review means this subset can proceed to human review. |
| Result and integration | Run the existing preflight for evidence completeness separately. Keep HC11 pending through the pre-entry pass. |
| Persistence or local state | Keep rule version, reviewed URL and date with the register. Commit only sanitized statuses. Never persist personal eligibility files in the app. |

Use these boundaries within `infrastructure/register.mjs and tools/readiness.mjs`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** None. With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D00-F02](../../../modules/D00-foundation/D00-F02-toolkit-setup/README.md), [D00-F09](../../../modules/D00-foundation/D00-F09-cost-monitoring/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**unreviewed → mapped → owner review → confirmed**

On `RULES_CHANGED` stop at the last reliable state. Return changed controls to pending, archive the dated prior reading and recheck the live entry form. Do not infer a later transition from a button click.

## Security and lifecycle

Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing. Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target.

Return changed controls to pending, archive the dated prior reading and recheck the live entry form.
