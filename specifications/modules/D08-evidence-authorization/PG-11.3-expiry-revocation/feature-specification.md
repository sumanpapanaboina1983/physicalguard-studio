# PG-11.3 · Expiry revocation · scope

## User and value

As the release reviewer, I need to verify the following outcome before moving on.

> A record valid immediately before expiry is invalid exactly at expiry and history remains available.

**FR-F068-01** — Resolve current control, policy, expiry and revocation facts on access. Append reasoned revoke events and link fresh review.

**BR-F068-01** — Restoring a control or changing filters cannot resurrect a revoked passport.

## Walkthrough

1. Use an injected clock at validUntil minus 1 ms, exactly validUntil and 1 ms later. Independently revoke an otherwise fresh record and restore CTRL-03.
2. Only the first time is valid. Revocation stays effective across restoration. Loss of a required control must also block current use before expiry.
3. Advance the exact clock through expiry, then remove CTRL-03 on another issued record. Revoke, restore the control and confirm historical bytes and current denial.

Historical issuance is immutable. Current applicability, trust, eligibility and human approval must remain independently inspectable. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Reject revoked records first, enforce the half-open validity interval and re-evaluate required bindings, proof expiry and policy status on every requested use. Make revocation append-only and idempotent per request. Expire cached projections at the earliest relevant dependency boundary. Return unavailable if live facts cannot be checked. Reproduce a lost CTRL-03 binding. Never infer current usability from an earlier approved flag alone.

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-11.3-expiry-revocation.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
