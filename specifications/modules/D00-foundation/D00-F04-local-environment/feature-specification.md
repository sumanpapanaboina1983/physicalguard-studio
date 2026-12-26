# D00-F04 · Local environment · scope

## User and value

As the delivery engineer, I need to verify the following outcome before moving on.

> Two isolated namespaces start with two machines and five seeded evidence items each.

**FR-F004-01** — Create sample environment file with dummy values, memory repository and repeatable local seed, then add disposable SQL integration profile.

**BR-F004-01** — Resetting one workspace never deletes another workspace or cloud data.

## Walkthrough

1. Start guest A and guest B. Create a v2 run in A. Delay its last write, reset A, then deliver that write.
2. Reject the old generation, preserve B byte for byte and show A the two seed machines with no v2 approval.
3. Force a reseed failure halfway through and inspect the old generation from a new client. Confirm a concurrent second namespace never changes.

Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Compare generation under a lock before writes. Reset rotates generation, cancels jobs and replaces only this namespace in one transaction. Key fixtures by namespace, generation and record ID. Keep seed data immutable and never use a cloud connection in the reset path. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D00-F04-local-environment.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
