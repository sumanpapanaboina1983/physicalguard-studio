# D01-F08 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- D01-F08`. Inspect `apps/studio/js/views.js with apps/bridge for new integrations` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Start a fresh guide, attempt approval before RT-2, finish the required runs, confirm once and revisit the approval chapter. Assert the following independently. First attempt reports blockers. One new passport exists after revisiting. A normal navigation through the same actions yields the same gate reasons.

## 2 · Implement the domain boundary

1. Resolve the next chapter from observed application events. Use the existing guide buttons to trigger the same handlers as free exploration.
2. Add explicit pauses for first divergence, impact, benchmark and approval. Require a separate confirmation in the reviewer dialog. Chapter navigation alone has no authority.
3. Keep guide position separate from domain state. Derive eligibility afresh on resume. Retain existing guide action names for automation.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

After approval offer the Warehouse B challenge, a safe reset and a link back to original evidence. Allow replay without resubmission. S01/S02 · js/views.js V.guide and V.presenter with PG.steps in engine.js. Preserve #guideGo and existing g-* actions, benchmark, review and challenge. Test backtracking without repeated side effects. Launch the guided experience. Walk all chapters with Tab and Enter. Exit after the comparison and resume from normal navigation.

Connect a test driver at `tests/drivers/D01-F08.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Complete the journey by keyboard in a fresh context, repeat through free exploration and compare candidate, run and approval counts across both paths.

## 4 · Close the failure path

Skipping ahead or replaying a chapter cannot issue evidence or duplicate approval. Return to the first unmet requirement with its action. Never insert evidence to advance a scripted step. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- D01-F08`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Observe a novice complete the journey without narration and compare audit entries. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
