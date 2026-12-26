# D01-F07 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F016-01 | TS-F016-01 | A held candidate increases held count while fleet count stays two. | Reconcile filtered cards with scoped record counts at the same revision. |
| AC-F016-02 | TS-F016-02 | Outdated refresh or reset cannot repopulate stale counts. | Open a held card during a fork then change filters. Compare the visible total to independently counted IDs at that revision. |
| AC-F016-03 | TS-F016-03 | Count identities once per workspace. Cross-check held configurations from the scoped assessment list and suppress stale summary updates. | Start with two active identities. Fork Atlas twice in disposable scopes and deliver an older summary after the current one. |
| AC-F016-04 | TS-F016-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F016-05 | TS-F016-05 | Inspect the timeline, pose and cargo at the same cursor. The current focus and selected machine survive a view switch. Count identities once per workspace. Cross-check held configurations from the scoped assessment list and suppress stale summary updates. | Use the accessible robot list to switch to Relay, select Atlas again and toggle the plan, zoom and follow controls while paused. |
| AC-F016-06 | TS-F016-06 | Ignore the delayed revision and request the current scoped count without replacing it with zero. | Open a held card during a fork then change filters. Compare the visible total to independently counted IDs at that revision. After ten route changes count retained animation loops, listeners and canvas instances against baseline. Block duplicate subscriptions, clipped primary controls and lost keyboard focus. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D01-F07-C01 | robots=2, heldCandidates=1, revision=7, currentRevision=7 | action=render, fleet=2 |
| D01-F07-C02 | robots=2, heldCandidates=3, revision=8, currentRevision=8 | action=render, fleet=2 |
| D01-F07-C03 | robots=2, heldCandidates=1, revision=6, currentRevision=7 | action=discard, fleet=-1 |
| D01-F07-C04 | robots=0, heldCandidates=0, revision=9, currentRevision=9 | action=render, fleet=0 |

Apply the same filters to summaries and drill-down queries. Make each card open its contributing rows with return context. Discard stale responses before changing counters. Use minus one only as the test sentinel for no render. Show unavailable metrics as unknown. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
