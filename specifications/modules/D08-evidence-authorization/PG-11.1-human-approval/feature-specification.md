# PG-11.1 · Human approval · scope

## User and value

As the release reviewer, I need to verify the following outcome before moving on.

> A fictional reviewer explicitly acknowledges restrictions and can approve once or reject with reason.

**FR-F066-01** — Check scoped reviewer, lock assessment head, re-evaluate inputs at current time and persist one decision plus audit in one transaction.

**BR-F066-01** — Change a dependency between opening and confirming. Reject the stale fingerprint without issuing a decision.

## Walkthrough

1. Two tabs open the same eligible fingerprint. Change a control before confirming tab A. Refresh tab B and reject with a reason.
2. A receives stale conflict. B can reject only against a fresh reviewable state. Neither path produces an approved passport. Repeat valid approval with one key to test idempotency.
3. Pause at confirmation, change the policy from a second connection and resume. Check zero approvals, refresh the review and force a concurrent double-click.

Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Lock the assessment and affected heads in stable order. Recompute eligibility using the authoritative clock and compare the current fingerprint under the same transaction. Unique decision per reviewed fingerprint and request key. Separate cancellation from rejection. Roll back writes on any audit or issuance failure. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-11.1-human-approval.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
