# PG-03.3 · Capability drift · scope

## User and value

As the machine owner, I need to verify the following outcome before moving on.

> Changing a payload bound is classified separately from a newly observed behavior.

**FR-F032-01** — Classify added, removed, expanded, reduced and uncertain bounds. Preserve source and coverage with each change.

**BR-F032-01** — A version string alone or incomparable environment never proves a capability gain.

## Walkthrough

1. Compare 2 kg and 3 kg supported payloads under matched conditions. Repeat after changing site as well.
2. Report a bound change only in the matched run. Cross-site comparison identifies the confound and cannot independently assert a new capability.
3. Compare the same 2 kg to 3 kg observation under equivalent conditions, then change only the site. Confirm expanded becomes incomparable.

Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Classify newly observed actions, expanded bounds, narrowed bounds and lost observation coverage separately. Normalize payload units before comparing intervals. Key the drift report to both profile digests and comparison context. Preserve an explicit reason for every incomparable dimension. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-03.3-capability-drift.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
