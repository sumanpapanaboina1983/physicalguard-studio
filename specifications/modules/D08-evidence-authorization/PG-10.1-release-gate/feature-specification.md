# PG-10.1 · Release gate · scope

## User and value

As the release reviewer, I need to verify the following outcome before moving on.

> Valid reused evidence plus required passes and active CTRL-03 produce eligible with no approval event.

**FR-F065-01** — Load canonical candidate, site, mission, policy, effective controls, required assumptions, invariants and evidence. Compute hold or eligibility with reasons and expiry.

**BR-F065-01** — Missing reused record, expired proof, stale policy, unknown requirement or unbound control forces hold.

## Walkthrough

1. Prepare a complete scoped set with RT-1, RT-2, required reuse and CTRL-03. Remove each prerequisite independently and repeat the assessment.
2. Complete case returns eligible without issuing a passport. All single omissions hold with matching reason. Reordering records does not change verdict.
3. Remove each requirement in isolation then two together and compare with a cold independent recomputation. A complete suite must still hold if a required assumption is missing.

Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Accumulate every blocker in deterministic order. The matrix shows the first reason. Include predicates, controls, rule and graph versions, exact evidence IDs and expiry in a canonical assessment fingerprint. Persist a scoped assessment snapshot and immutable input list. Never read eligibility from a client flag. Resolve clock and authorization from trusted services. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-10.1-release-gate.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
