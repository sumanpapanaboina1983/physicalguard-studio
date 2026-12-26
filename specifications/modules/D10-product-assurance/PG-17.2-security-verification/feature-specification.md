# PG-17.2 · Security verification · scope

## User and value

As the independent reviewer, I need to verify the following outcome before moving on.

> Each visitor can read only their records and a reviewer can only approve an eligible exact scope.

**FR-F077-01** — Use owned local test identities, verify protected reads and writes, stale reviewer conflicts, rejected client verdicts and sanitized errors.

**BR-F077-01** — Cross-scope references, expired session and replayed approval cannot create decision or disclose records.

## Walkthrough

1. Run a permission matrix over guest A, guest B and scoped reviewer using fresh, expired and replayed decisions in a local test tenant.
2. Only the assigned reviewer and valid fingerprint can commit. Reject foreign lookups without subject data. Inspect redacted audit entries for forbidden successes.
3. Repeat the expired and cross-workspace reads during reset, then verify the original valid session can access only its own remaining records.

A guessed value, test fixture or empty job cannot be evidence of a successful release. Keep the work in its operator or engineering workflow. Do not add a navigation destination.

## Decision boundary

Exercise authenticated review, list, read, export and reset at the application boundary. This matrix projects the review action with valid reasons and acknowledgment. Retain role labels, expected response category, observed counts and redacted correlation IDs. Never save credentials or full session headers. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-17.2-security-verification.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
