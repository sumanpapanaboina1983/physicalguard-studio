# D01-F04 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F013-01 | TS-F013-01 | Selecting Relay changes route and inspector without changing Atlas mission or counting v2 twice. | Read selected pose and timestamp against a separate per-robot trace. |
| AC-F013-02 | TS-F013-02 | A missing sample displays unknown, never the previous robot value. | Rapidly alternate Atlas and Relay during an update, then unplug the selected sample stream. Match inspector values against the two source sequences. |
| AC-F013-03 | TS-F013-03 | Map selection remains Relay. Inspector displays unavailable position and never copies Atlas values. Reconnecting Relay updates exactly its own marker. | Select Atlas, then Relay. Deliver a delayed Atlas update after Relay becomes active. Remove the latest Relay pose. |
| AC-F013-04 | TS-F013-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F013-05 | TS-F013-05 | Inspect the timeline, pose and cargo at the same cursor. The current focus and selected machine survive a view switch. Map selection remains Relay. Inspector displays unavailable position and never copies Atlas values. Reconnecting Relay updates exactly its own marker. | Use the accessible robot list to switch to Relay, select Atlas again and toggle the plan, zoom and follow controls while paused. |
| AC-F013-06 | TS-F013-06 | Keep the current robot selected, clear the current pose and wait for its own fresh frame. | Rapidly alternate Atlas and Relay during an update, then unplug the selected sample stream. Match inspector values against the two source sequences. After ten route changes count retained animation loops, listeners and canvas instances against baseline. Block duplicate subscriptions, clipped primary controls and lost keyboard focus. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D01-F04-C01 | selected=Atlas, sampleRobot=Atlas, fresh=true | showPose=true, label=current |
| D01-F04-C02 | selected=Relay, sampleRobot=Atlas, fresh=true | showPose=false, label=unknown |
| D01-F04-C03 | selected=Relay, sampleRobot=Relay, fresh=false | showPose=false, label=stale |
| D01-F04-C04 | selected=Relay, sampleRobot=Relay, fresh=true | showPose=true, label=current |

Refresh marker, planned route, legend and inspector in one update. Preserve the other machine’s mission and never infer a new robot from a configuration fork. On missing or stale telemetry expose last-seen time and unknown current position. Recenter only on explicit follow or selection. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
