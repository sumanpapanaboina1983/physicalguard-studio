# D01-F02 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F011-01 | TS-F011-01 | An evidence drill-down returns to the same version and selected row after Back. | Check URL, focus, selection and row count before and after return. |
| AC-F011-02 | TS-F011-02 | An invalid deep link or expired scope offers safe restart without showing stale data. | Deep-link to EV-104, press Back while a detail read is delayed, then Forward. A late reply must never overwrite the visible selection. |
| AC-F011-03 | TS-F011-03 | Before reset restore the originating filter, focus and version. After reset offer the new session without redisplaying old details. | Open EV-104 from the v2 comparison with a filter. Press Back twice, then Forward. Repeat after reset. |
| AC-F011-04 | TS-F011-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F011-05 | TS-F011-05 | Verify a single shell, visible workspace and source indicator. Back restores the old selection only in the same generation. Before reset restore the originating filter, focus and version. After reset offer the new session without redisplaying old details. | Open the welcome screen in an isolated context. Use Explore and visit all six existing hashes. Re-enter with the guide and then reset. |
| AC-F011-06 | TS-F011-06 | Clear inaccessible entity details and offer the nearest valid parent route. Restore focus to its heading. | Deep-link to EV-104, press Back while a detail read is delayed, then Forward. A late reply must never overwrite the visible selection. After ten route changes count retained animation loops, listeners and canvas instances against baseline. Block duplicate subscriptions, clipped primary controls and lost keyboard focus. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D01-F02-C01 | route=evidence, scope=active, selection=EV-104 | view=evidence, restoreFocus=true |
| D01-F02-C02 | route=machines, scope=active, selection=R-104 | view=machines, restoreFocus=true |
| D01-F02-C03 | route=unknown, scope=active, selection=none | view=recovery, restoreFocus=false |
| D01-F02-C04 | route=evidence, scope=expired, selection=EV-104 | view=restart, restoreFocus=false |

Save a scoped origin descriptor with route, selected ID, filters, scroll anchor and focus. Restore after data resolves and abort superseded requests. On invalid links show a safe recovery route. On expiry clear stale projections before prompting for a new workspace. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
