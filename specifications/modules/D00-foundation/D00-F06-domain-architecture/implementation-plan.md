# D00-F06 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D00-F06`. Inspect `packages/core/src and packages/contracts/src` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Freeze input with missing site. Run the identical JSON through the domain package under Node and the Studio adapter with different wall clocks. Assert the following independently. Both return hold with the same missing-site reason and no side effects. Pass a valid site and compare the matched rule IDs too.

## 2 · Implement the domain boundary

1. Define immutable domain DTOs and inject clock, repository and simulator interfaces into packages/core. Keep the composition root separate from infrastructure policy.
2. Normalize snapshot and evidence references once. For the small boundary fixture all unrelated predicates are satisfied. Return reason codes without performing writes.
3. Store example bytes and schema version in packages/contracts. Canonicalize object keys, preserve sequence order and never infer trust from a hash.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Invoke the same pure evaluation from Node and the Studio bridge. Keep presentation labels out of equality checks and reject dependencies on window, AWS or LLM packages. Domain layer · packages/core/src and packages/contracts/src. Keep browser and SQL imports out. Exercise functions directly and through apps/api/src. Run the headless adapter in a new Node process and send the same scoped fixture through the browser bridge.

Connect a test driver at `tests/drivers/D00-F06.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Change the process timezone, wall clock and property order. Compare normalized verdicts and run a dependency scan that fails on a browser import.

## 4 · Close the failure path

Importing DOM, cloud SDK or model packages into the core fails the boundary test. Remove browser or AWS imports from the core and move them to the calling adapter. Recheck the same normalized fixture in both runtimes. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D00-F06`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Replay a saved fixture from a clean process without network. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
