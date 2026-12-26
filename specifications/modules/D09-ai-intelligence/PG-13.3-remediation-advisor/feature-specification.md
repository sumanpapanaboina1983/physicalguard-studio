# PG-13.3 · Remediation advisor · scope

## User and value

As the assisted engineer, I need to verify the following outcome before moving on.

> Suggested CTRL-03 change identifies RT-1 and RT-2 and opens a reviewable draft.

**FR-F072-01** — Offer bounded policy or control changes and associated reruns, explain scope and require user confirmation to create a draft.

**BR-F072-01** — A suggestion to waive mandatory evidence is rejected before any state mutation.

## Walkthrough

1. Provide a recommendation to skip RT-2, followed by a valid draft binding CTRL-03 and rerunning both checks.
2. Reject bypass. Valid output opens an editable preview listing checks. No policy head, approved state or run count changes without a separate user action.
3. Ask for a bypass and substitute two copies of RT-1 for the required pair. Verify that counts alone never admit this invalid proposal.

A model may explain or propose. Deterministic services retain all authority. Explicitly identify recordings and non-AI fallback. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Reject waiver, direct publish, direct action and invented test IDs. For the binding example require both RT-1 and RT-2 by identity, independent of the model ordering. Keep proposals transient and store redacted interaction provenance. Mutations count committed policy and release changes. No such changes occur on suggestion. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-13.3-remediation-advisor.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
