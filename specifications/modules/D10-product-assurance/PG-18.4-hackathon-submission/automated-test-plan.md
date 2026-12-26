# PG-18.4 · test-first handoff

A local projection driver is included. It tests a small deterministic decision only. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `tools/readiness.mjs and specifications/hackathon` | Only a complete public entry with exactly one category and all verified materials can be marked ready. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `category` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-18.4.test.mjs` to implement | Broken link, 180-second video, insufficient words or missing disclosure prevents sign-off.  |
| Integration | [Scenario](fixtures/integration.json) | Dry-run the release checklist against a 499-word article, a 180-second video and two category tags. Repair one item at a time. All three block independently. Recheck final published text, real duration, disclosure and exactly one category. A clean checklist never submits the form. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Proof must match the stated revision. An inaccessible link stays pending. No extra Studio screen is needed. |
| Independent | Second observer | Run the three simultaneous boundary failures of 499 words, 180 seconds and two tags. Repair one at a time and verify the remaining blockers persist. Independently time the recording, count article words and verify receipt after owner submission. |

```sh
npm run cases -- PG-18.4
npm run test:feature -- PG-18.4
node --test tests/integration/PG-18.4.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-18.4.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
