# SkillEvidence · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Check the selected CLI and profile privately. Follow the current signed-in tooling instructions, restart the coding session and inspect discovery. |
| Core behavior | Capture a real Amplify skill invocation, repository diff, command result and commit. Compare the invocation target with the diff, keeping installation and usage distinct. |
| Result and integration | Inspect for identifiers and credentials before copying. Quarantine sensitive proof ahead of evaluating completeness. |
| Persistence or local state | Index sanitized installation and use under different artifact references for HC02 and HC03. Keep raw proof out of Git. |

Use these boundaries within `specifications/hackathon/toolkit-usage-evidence.md`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D00-F01](../../../modules/D00-foundation/D00-F01-hackathon-compliance/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [D00-F03](../../../modules/D00-foundation/D00-F03-project-scaffolding/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**CLI verified → installed → discovered → usage linked**

On `SKILL_NOT_DISCOVERED` stop at the last reliable state. Inspect the active CLI and session, restart Claude Code, then capture a genuine matching invocation. Never reconstruct proof from memory. Do not infer a later transition from a button click.

## Security and lifecycle

Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing. Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target.

Inspect the active CLI and session, restart Claude Code, then capture a genuine matching invocation. Never reconstruct proof from memory.
