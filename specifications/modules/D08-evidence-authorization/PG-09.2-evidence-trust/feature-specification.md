# PG-09.2 · Evidence trust · scope

## User and value

As the release reviewer, I need to verify the following outcome before moving on.

> A previously passing test can display expired for the current scope while history still reads passed.

**FR-F064-01** — Independently check provenance, integrity, method, applicability, sufficiency and freshness, explain each reason and classify demo-only sources.

**BR-F064-01** — Valid digest alone or client-supplied verdict cannot confer sufficient trust.

## Walkthrough

1. Take a valid-looking digest and change provenance from verified observer to browser fixture. Then remove EV-104 from a complete-looking set.
2. Neither can count as trusted proof. Preserve raw record labels, distinguish untrusted source from missing record and show the relevant gate reason.
3. Remove EV-104 after an eligible read then refresh directly. Replace a verified observation with an identical untrusted fixture and compare the distinct blockers.

Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Determine source trust, method sufficiency and target applicability independently. A signed-looking client value, replay label or original pass alone is insufficient. Persist the assessment and evidence revision, never rewrite source provenance. Recheck on use to catch missing records and time-based expiry. Reproduce absent EV-104. PG.reuse must resolve every referenced record at use time.

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-09.2-evidence-trust.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
