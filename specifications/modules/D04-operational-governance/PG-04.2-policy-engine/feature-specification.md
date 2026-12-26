# PG-04.2 · Policy engine · scope

## User and value

As the policy author, I need to verify the following outcome before moving on.

> Standard stock in authorized A allows, controlled stock without separate authority denies and missing site holds.

**FR-F036-01** — Evaluate typed predicates deterministically, prioritize applicable explicit deny, require complete context for allow, distinguish hold from prohibited access.

**BR-F036-01** — Overlapping allow cannot defeat matching deny. Absent control yields no permit.

## Walkthrough

1. Match a broad allow and a controlled-stock deny in both orders. Remove the site. Finally use ordinary stock with all mandatory controls.
2. Deny both overlapping cases. Missing required context holds. Ordinary retrieval permits under the allowed rule. Compare reasons and zero decision side effects.
3. Permute matching permit and denial rules and compare all outcomes. Remove context, then restore only the required control.

Authorization uses explicit deterministic rules. A preview or observation has no power to bind a control or approve a request. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Evaluate rule matches without dependence on declaration order. In a known scope an explicit deny wins, no permit means default deny, a missing mandatory control holds an otherwise permitted action. Keep evaluation pure. Bind a decision receipt to request digest, snapshot and policy revision. Store it only through the caller’s audit transaction. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-04.2-policy-engine.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
