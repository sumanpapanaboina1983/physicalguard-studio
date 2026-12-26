# PG-04.1 · work plan

## 1 · Establish the starting point

Run `npm run verify`, `npm run test:known` and `npm run cases -- PG-04.1`. Inspect `packages/policy/src/RuleEditor.ts` and the [screen map](../../../experience-design/screen-integration-map.md). Record existing failures. 

Write a failing integration test before adding behavior. Create a draft blocking a controlled item with no action selected. Restore the action and compare with current production policy. Assert the following independently. Inline error clears when fixed. Preview reports one changed outcome. Published head remains unchanged until explicit version publication.

## 2 · Implement the domain boundary

1. Build a structured editor for principal, action, asset, site and control references. Preserve a separate working draft from the published head.
2. Validate required fields, supported operations, control existence and rule overlaps. Present field-level diagnostics and the effective scope in plain language.
3. Use a scoped draft revision with author and edit timestamp. Keep publication under D04-F06 and redact sensitive principal metadata.

Load [the operation definitions](contracts/operation.d.ts) as design input. Validate wire data at runtime, test missing fields and reject stale references. Keep the projection [cases](fixtures/cases.json) out of production imports.

## 3 · Deliver one connected path

Store valid drafts with a base version. A valid draft is eligible for publication review only. Cancel restores the last persisted draft without changing the head. S05 · #policies in js/views-trust.js V.polTest, V.polLib, V.polEdit and V.ctrl3. Reuse draft, version and control views. Confirm published version on the next run. Open the policy tester. Change site, asset and configuration one at a time. Clear the site and retry with Warehouse A.

Connect a test driver at `tests/drivers/PG-04.1.mjs` to the actual implementation for the probe inputs. Use an existing driver as a starting point if present. Then implement a separate test with the complete record and consumer. Remove a required action, attempt publication, repair it and preview. Check the active policy revision after every click.

## 4 · Close the failure path

Invalid scope or empty action marks the field and prevents publishing. Keep the draft editable and focus the invalid rule. Active policy continues unchanged. Repeat the original input only after reconciling earlier effects.

## 5 · Verify the handoff

Run `npm run test:feature -- PG-04.1`, relevant integration and browser suites, `npm run verify` and the previously failing suite. Independently check the result. Compare persisted published version with the draft before and after cancel. Record each of the [six criteria](acceptance-criteria.md) with actual evidence.
