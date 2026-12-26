# PG-17.1 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-17.1`. Inspect `tests/journeys and tests/integration` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Complete J01–J06 in A with B open at welcome. Repeat after deliberately omitting the link to one required proof in a disposable fixture. Assert the following independently. First run preserves B. Second run fails the appropriate gate assertion with trace and fixture identifier. Restore the fixture without editing the assertion.

## 2 · Implement the domain boundary

1. Launch a fresh test workspace and independent peer. Pin the build and catalog. Drive J01 through J06 through real navigation, capturing request and frame identifiers.
2. Assert every screen transition against a second observer, including prior-version stability, negative site challenge and the original peer workspace. Add J07 through J12 as their capabilities land.
3. Write a sanitized trace, expected and observed decision IDs, screenshots and per-step timings for each browser. Keep peer data synthetic.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Fail the journey if a required link is missing or a UI label disagrees with the stored record. The release flag refers to this suite only. Keep explicit failures visible. CI / verification · tests and evidence. Exercise the actual app and keep internal reports outside public navigation. Run the documented job in a disposable checkout and inspect its machine-readable report and artifact links from a separate account or profile when applicable.

Connect a test driver at `tests/drivers/PG-17.1.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Remove a required proof from a controlled seed then rerun the same browser path. Verify the gate and the assertion both prevent a false green.

## 4 · Close the failure path

Dropping a required evidence link causes a failing assertion with a reproducible trace. Preserve the trace and reproduce from a new profile. Never skip the failed chapter to make the suite green. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-17.1`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Re-run on a fresh checkout against independently fixed expected outcomes. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
