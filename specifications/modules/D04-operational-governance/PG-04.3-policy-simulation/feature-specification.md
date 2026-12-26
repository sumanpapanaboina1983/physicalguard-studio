# PG-04.3 · Policy simulation · scope

## User and value

As the policy author, I need to verify the following outcome before moving on.

> Switch from floor to experiment and see the scope precondition change with trace.

**FR-F037-01** — Use the shared evaluator in a read-only sandbox. Show inputs, matching rules, failed predicates and which facts are hypothetical.

**BR-F037-01** — Testing a hypothetical distinct authorization never binds a real control or issues approval.

## Walkthrough

1. Test one candidate in test scope and floor scope. Toggle a hypothetical authorization on and off. Reload actual controls.
2. Show the different matching predicates. Compare stored versions, passport count and control bindings before and after. No mutation is allowed.
3. Change the hypothetical grant in Lab, switch to floor then inspect CTRL-03 and current decision fingerprint from another session.

Authorization uses explicit deterministic rules. A preview or observation has no power to bind a control or approve a request. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Apply the same policy evaluator and project both matched and unmatched conditions. In observation mode show what enforcement would have denied. Cache preview results only inside the active form, invalidating on input change. Persistent writes in the matrix count changes to governance records. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-04.3-policy-simulation.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
