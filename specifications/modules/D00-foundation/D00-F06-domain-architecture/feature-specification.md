# D00-F06 · Domain architecture · scope

## User and value

As the delivery engineer, I need to verify the following outcome before moving on.

> Pinned input produces identical reason codes in Node and the browser adapter.

**FR-F006-01** — Define typed ports for clock, store, policy, simulator and verification. Route the same fixture through a headless adapter and UI service.

**BR-F006-01** — Importing DOM, cloud SDK or model packages into the core fails the boundary test.

## Walkthrough

1. Freeze input with missing site. Run the identical JSON through the domain package under Node and the Studio adapter with different wall clocks.
2. Both return hold with the same missing-site reason and no side effects. Pass a valid site and compare the matched rule IDs too.
3. Change the process timezone, wall clock and property order. Compare normalized verdicts and run a dependency scan that fails on a browser import.

Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target. Keep the work in its operator or engineering workflow. Do not add a navigation destination.

## Decision boundary

Normalize snapshot and evidence references once. For the small boundary fixture all unrelated predicates are satisfied. Return reason codes without performing writes. Store example bytes and schema version in packages/contracts. Canonicalize object keys, preserve sequence order and never infer trust from a hash. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D00-F06-domain-architecture.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
