# D01-F07 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D01-F07`. Inspect `apps/studio/js/views.js with apps/bridge for new integrations` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Start with two active identities. Fork Atlas twice in disposable scopes and deliver an older summary after the current one. Assert the following independently. Count identities once per workspace. Cross-check held configurations from the scoped assessment list and suppress stale summary updates.

## 2 · Implement the domain boundary

1. Request an overview for one scope and revision. Count physical machine IDs once, candidate states separately and incidents by active episode.
2. Apply the same filters to summaries and drill-down queries. Make each card open its contributing rows with return context.
3. Cache summaries by workspace, filter and as-of revision. Invalidate on reset, review, incident transitions and new assessments.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Discard stale responses before changing counters. Use minus one only as the test sentinel for no render. Show unavailable metrics as unknown. S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated. Use the accessible robot list to switch to Relay, select Atlas again and toggle the plan, zoom and follow controls while paused.

Connect a test driver at `tests/drivers/D01-F07.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Open a held card during a fork then change filters. Compare the visible total to independently counted IDs at that revision.

## 4 · Close the failure path

Outdated refresh or reset cannot repopulate stale counts. Ignore the delayed revision and request the current scoped count without replacing it with zero. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D01-F07`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Reconcile filtered cards with scoped record counts at the same revision. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
