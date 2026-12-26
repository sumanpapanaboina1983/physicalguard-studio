# D00-F02 · Toolkit setup · scope

## User and value

As the delivery engineer, I need to verify the following outcome before moving on.

> A fresh Claude session discovers aws-amplify and its action links to an actual revision.

**FR-F002-01** — Verify CLI help, add the Amplify skill through the Toolkit, restart Claude Code, invoke it for a real project change and capture sanitized diff.

**BR-F002-01** — Installation alone or a screenshot with credentials cannot satisfy usage.

## Walkthrough

1. Give the reviewer an install transcript and a diff without an invocation. Add an invocation pointing to another commit.
2. Both sets remain incomplete. Provide a sanitized invocation for the same change and have the reviewer reproduce skill discovery independently.
3. Have another reader find the exact changed file using the recorded session. Repeat against the adjacent commit and require a mismatch.

Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target. Keep the work in its operator or engineering workflow. Do not add a navigation destination.

## Decision boundary

Capture a real Amplify skill invocation, repository diff, command result and commit. Compare the invocation target with the diff, keeping installation and usage distinct. Index sanitized installation and use under different artifact references for HC02 and HC03. Keep raw proof out of Git. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D00-F02-toolkit-setup.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
