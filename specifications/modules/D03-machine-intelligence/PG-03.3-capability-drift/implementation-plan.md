# PG-03.3 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-03.3`. Inspect `packages/machines/src/DriftClassifier.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Compare 2 kg and 3 kg supported payloads under matched conditions. Repeat after changing site as well. Assert the following independently. Report a bound change only in the matched run. Cross-site comparison identifies the confound and cannot independently assert a new capability.

## 2 · Implement the domain boundary

1. Create aligned profiles by action, object class, source quality, predicate version and operating conditions. Reject comparisons across unmatched sites or measurement methods.
2. Classify newly observed actions, expanded bounds, narrowed bounds and lost observation coverage separately. Normalize payload units before comparing intervals.
3. Key the drift report to both profile digests and comparison context. Preserve an explicit reason for every incomparable dimension.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Route material changes to impact analysis with the old and new observation references. Do not infer capability from a version string. S03 · #machines in js/views-machines.js V.mCaps and V.explorer. Preserve trace drill-down, declared versus observed capabilities, composition and separate permission state. Open the capabilities section under Machines. Toggle both configurations and follow the first observation link back to its run.

Connect a test driver at `tests/drivers/PG-03.3.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Compare the same 2 kg to 3 kg observation under equivalent conditions, then change only the site. Confirm expanded becomes incomparable.

## 4 · Close the failure path

A version string alone or incomparable environment never proves a capability gain. Display changed context dimensions and schedule matched observations before asserting a behavior gain. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-03.3`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare changed set to labeled equal-scope and mixed-site examples. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
