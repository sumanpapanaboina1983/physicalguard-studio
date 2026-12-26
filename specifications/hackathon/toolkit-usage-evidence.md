# Toolkit Usage Evidence

Source checked 2026-12-25 · [AWS instructions for coding agents](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-with-ai-agents.html). Verify current CLI help before use. On a machine with authorized AWS access, use current AWS CLI v2 and Node 24+. Authenticate through the intended profile, for example aws login or aws sso login where configured. Verify identity privately.

~~~sh
aws --version
aws amplifygen3 help
aws agent-toolkit help
aws agent-toolkit add-skill --skill-name aws-amplify
~~~

Restart Claude Code. Verify skill discovery and capture sanitized installation evidence. Then ask it to invoke aws-amplify to assess the current app root, create or update the minimal approved preview configuration and explain the planned change. Inspect any existing amplify.jsonc before creating a new app. Only after scope and cost approval, use the skill for the actual build and preview. Retain skill invocation, dated change, file diff, revision, preview result and lesson. Never fabricate terminal output. Do not include account identifiers or tokens in public proof.
