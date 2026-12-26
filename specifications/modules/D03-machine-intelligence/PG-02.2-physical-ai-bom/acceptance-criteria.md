# PG-02.2 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F027-01 | TS-F027-01 | Export then reimport preserves component identities, versions and canonical digest. | Independently validate the exported object and compare canonical components. |
| AC-F027-02 | TS-F027-02 | Duplicate component, unknown major version or dangling reference fails without modifying the active manifest. | Round-trip two manifests with reversed keys and equivalent components. Change only one version and require the digest to change. |
| AC-F027-03 | TS-F027-03 | Order-independent digest is stable. Dangling reference identifies B and C. Last valid manifest and active pointer remain unchanged. | Serialize a two-component manifest, permute component order and import. Then give component B a dependency on nonexistent C. |
| AC-F027-04 | TS-F027-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F027-05 | TS-F027-05 | Verify heading, component version, selection and the baseline indicator against the manifest. The slider changes presentation only. Order-independent digest is stable. Dangling reference identifies B and C. Last valid manifest and active pointer remain unchanged. | Open Machines, switch baseline and candidate, select the manipulation controller and adjust the existing exploded-parts slider. |
| AC-F027-06 | TS-F027-06 | Report the owning and referenced component IDs. Correct the source and stage a complete reimport. | Round-trip two manifests with reversed keys and equivalent components. Change only one version and require the digest to change. Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-02.2-C01 | schemaMajor=1, duplicate=false, dangling=false | accepted=true, reason=clear |
| PG-02.2-C02 | schemaMajor=2, duplicate=false, dangling=false | accepted=false, reason=version |
| PG-02.2-C03 | schemaMajor=1, duplicate=true, dangling=false | accepted=false, reason=duplicate |
| PG-02.2-C04 | schemaMajor=1, duplicate=false, dangling=true | accepted=false, reason=reference |

Check that every dependency resolves. Sort unordered components by stable ID, normalize object keys and preserve ordered operations. Calculate a versioned canonical digest. Write the manifest and relationship rows atomically and show changes in the exploded component view. Export schema plus source digest for revalidation. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
