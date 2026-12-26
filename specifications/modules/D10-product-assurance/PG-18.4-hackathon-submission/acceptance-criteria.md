# PG-18.4 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F083-01 | TS-F083-01 | Only a complete public entry with exactly one category and all verified materials can be marked ready. | Independently time the recording, count article words and verify receipt after owner submission. |
| AC-F083-02 | TS-F083-02 | Broken link, 180-second video, insufficient words or missing disclosure prevents sign-off. | Run the three simultaneous boundary failures of 499 words, 180 seconds and two tags. Repair one at a time and verify the remaining blockers persist. |
| AC-F083-03 | TS-F083-03 | All three block independently. Recheck final published text, real duration, disclosure and exactly one category. A clean checklist never submits the form. | Dry-run the release checklist against a 499-word article, a 180-second video and two category tags. Repair one item at a time. |
| AC-F083-04 | TS-F083-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 6 inputs without passing any expected value to the driver. |
| AC-F083-05 | TS-F083-05 | Proof must match the stated revision. An inaccessible link stays pending. No extra Studio screen is needed. All three block independently. Recheck final published text, real duration, disclosure and exactly one category. A clean checklist never submits the form. | Review the local artifact from a clean checkout, then open any public links in a signed-out context appropriate to their audience. |
| AC-F083-06 | TS-F083-06 | Keep the entry in draft. Correct each remaining obligation and recheck the public materials before owner submission. | Run the three simultaneous boundary failures of 499 words, 180 seconds and two tags. Repair one at a time and verify the remaining blockers persist. Rerun on an independent checkout or clean profile. Retain commit, environment, counts, failure traces and unknowns. No mandatory assertion may be skipped silently. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-18.4-C01 | tags=1, words=500, seconds=179, disclosure=true, rights=true | ready=true, reason=clear |
| PG-18.4-C02 | tags=1, words=499, seconds=179, disclosure=true, rights=true | ready=false, reason=article |
| PG-18.4-C03 | tags=1, words=500, seconds=180, disclosure=true, rights=true | ready=false, reason=duration |
| PG-18.4-C04 | tags=2, words=500, seconds=179, disclosure=true, rights=true | ready=false, reason=category |
| PG-18.4-C05 | tags=1, words=500, seconds=179, disclosure=false, rights=true | ready=false, reason=disclosure |
| PG-18.4-C06 | tags=1, words=500, seconds=179, disclosure=true, rights=false | ready=false, reason=rights |

Check exactly one allowed category, actual article word count, duration below 180 seconds, spoken disclosure, description prefix, rights and original work. The disclosure field represents both disclosure checks. Report all independent blockers and keep submission manual. After actual authorized entry capture private confirmation and monitor public availability through judging. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
