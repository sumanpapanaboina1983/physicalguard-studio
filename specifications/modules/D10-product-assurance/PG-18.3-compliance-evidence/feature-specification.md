# PG-18.3 · Compliance evidence · scope

## User and value

As the independent reviewer, I need to verify the following outcome before moving on.

> Each required row has a verified owner, timestamp, revision and accessible artifact.

**FR-F082-01** — Connect every shipping item to a redacted, independently reviewable record, installation and use proof, cost period and public links.

**BR-F082-01** — Missing usage proof, stale deployment URL or exposed credential blocks readiness.

## Walkthrough

1. Give the reviewer a register with installation proof copied into the usage row and a preview link from a different revision.
2. Reject both mismatches. Replace with revision-matched distinct evidence, open in the intended audience context and record reviewer and timestamp.
3. Replace a usage link with the installation anchor and point deployment proof at a stale revision. Ensure both discrepancies remain visible after fixing only one.

A guessed value, test fixture or empty job cannot be evidence of a successful release. Keep the work in its operator or engineering workflow. Do not add a navigation destination.

## Decision boundary

Check installation and actual skill use against distinct material, verify the public audience of each link and quarantine exposed identifiers. Field preflight does not confirm the content. Maintain a private register with sanitized references and separate public index. No identity or payment documents in a public source tree. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-18.3-compliance-evidence.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
