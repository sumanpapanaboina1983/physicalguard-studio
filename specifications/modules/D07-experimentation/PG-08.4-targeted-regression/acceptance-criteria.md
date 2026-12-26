# PG-08.4 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F059-01 | TS-F059-01 | AS-04 change selects RT-2 and ordinary-work RT-1 even if only the restricted case changed. | Compare selected IDs with independently labeled expected IDs and exhaustive results. |
| AC-F059-02 | TS-F059-02 | An unmapped dependency cannot shrink the test set or silently grant eligibility. | Allow a user to request only RT-2 under the normal policy. Compare the final included set to the policy invariant list and an exhaustive reference. |
| AC-F059-03 | TS-F059-03 | Selector includes both tests with separate reasons. Unknown mapping expands to the full catalog or holds. Compare against independent labels. | Label AS-04 as affected and RT-1 as invariant. Submit a user-selected list containing only RT-2. Add an unmapped dependency. |
| AC-F059-04 | TS-F059-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F059-05 | TS-F059-05 | Requested, completed and missing counts reconcile to the visible case list. Distinguish incompleteness in text from observed failure. Selector includes both tests with separate reasons. Unknown mapping expands to the full catalog or holds. Compare against independent labels. | Use the planned Validation tab within Lab. Filter by claim, expand a case, follow its frame link and return. |
| AC-F059-06 | TS-F059-06 | Expand to the complete pinned inventory. Hold if the available cases cannot cover all mandatory claims. | Allow a user to request only RT-2 under the normal policy. Compare the final included set to the policy invariant list and an exhaustive reference. Record completed, failed, cancelled and missing IDs per cohort. Run matched repetitions under the same snapshot. No benefit claim survives a missed affected case or missing denominator. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-08.4-C01 | affected=RT-2, mappingComplete=true, mandatory=RT-1 | selection=both |
| PG-08.4-C02 | affected=none, mappingComplete=true, mandatory=RT-1 | selection=ordinary |
| PG-08.4-C03 | affected=RT-2, mappingComplete=false, mandatory=RT-1 | selection=full |
| PG-08.4-C04 | affected=RT-2, mappingComplete=true, mandatory=none | selection=restricted |

Full coverage is required for missing mappings. The projection uses a tiny catalog containing RT-1, RT-2 and an independent third check. Both means RT-1 plus RT-2. No mandatory check is a synthetic policy variant only. Deduplicate selected IDs and return a positive reason for every inclusion plus proof of applicability for each exclusion. An empty or inconsistent required set must hold for review. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
