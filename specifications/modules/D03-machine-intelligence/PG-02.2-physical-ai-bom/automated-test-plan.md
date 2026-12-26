# PG-02.2 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/machines/src/ManifestCodec.ts` | Export then reimport preserves component identities, versions and canonical digest. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `schemaVersion` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-02.2.test.mjs` to implement | Duplicate component, unknown major version or dangling reference fails without modifying the active manifest.  |
| Integration | [Scenario](fixtures/integration.json) | Serialize a two-component manifest, permute component order and import. Then give component B a dependency on nonexistent C. Order-independent digest is stable. Dangling reference identifies B and C. Last valid manifest and active pointer remain unchanged. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Verify heading, component version, selection and the baseline indicator against the manifest. The slider changes presentation only. |
| Independent | Second observer | Round-trip two manifests with reversed keys and equivalent components. Change only one version and require the digest to change. Independently validate the exported object and compare canonical components. |

```sh
npm run cases -- PG-02.2
npm run test:feature -- PG-02.2
node --test tests/integration/PG-02.2.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-02.2.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
