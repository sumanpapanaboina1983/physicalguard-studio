# D00-F07 · Security configuration · scope

## User and value

As the delivery engineer, I need to verify the following outcome before moving on.

> Visitors A and B can mutate separate candidates and reset only their own.

**FR-F007-01** — Issue opaque session tokens on trusted server, bind actor and scope, enforce expiry, origin and operation permissions before every read or write.

**BR-F007-01** — Foreign record IDs, expired cookies and forged reviewer fields grant no data or decision.

## Walkthrough

1. Mint two guest scopes. Submit A’s candidate under B’s cookie and add reviewer=true to the payload.
2. Deny and record no success. Use A with an expired cookie and expect 401. A new guest session cannot inherit A’s data.
3. Observe the same operation in two browser contexts. Confirm the foreign response reveals neither ownership nor the existence of the record.

Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

For this matrix, exercise a permitted scoped draft update. Reject injected reviewer fields, foreign records and expired sessions. Require approved origin and CSRF protection for cookie writes. Partition business keys by workspace and check membership in the query. Persist only a token digest and expiry. Redact headers from logs. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D00-F07-security-configuration.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
