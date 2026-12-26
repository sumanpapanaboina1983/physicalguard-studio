# D01-F03 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F012-01 | TS-F012-01 | Switching from 3D to plan at the latch event shows the same pose and cargo. | Compare visible coordinates with the pinned trace on both renderers. |
| AC-F012-02 | TS-F012-02 | Loss of WebGL switches to 2D with a source notice, never duplicate frames. | Pause on a latch change, force WebGL loss and compare projected object IDs, position and tick to the stored frame through the plan fallback. |
| AC-F012-03 | TS-F012-03 | Same cursor and cargo in both views. A single plan renderer takes over and no new run or duplicate animation loop appears. | Pause on the first latch-open frame and record run, sequence, parcel and pose. Switch to plan and back. Force context loss in a test harness. |
| AC-F012-04 | TS-F012-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F012-05 | TS-F012-05 | Inspect the timeline, pose and cargo at the same cursor. The current focus and selected machine survive a view switch. Same cursor and cargo in both views. A single plan renderer takes over and no new run or duplicate animation loop appears. | Use the accessible robot list to switch to Relay, select Atlas again and toggle the plan, zoom and follow controls while paused. |
| AC-F012-06 | TS-F012-06 | Unmount the old renderer and draw the same accepted frame in plan view. Restore the twin only after an explicit retry. | Pause on a latch change, force WebGL loss and compare projected object IDs, position and tick to the stored frame through the plan fallback. After ten route changes count retained animation loops, listeners and canvas instances against baseline. Block duplicate subscriptions, clipped primary controls and lost keyboard focus. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D01-F03-C01 | webgl=true, requested=twin, seq=42 | renderer=twin, visibleSeq=42 |
| D01-F03-C02 | webgl=false, requested=twin, seq=42 | renderer=plan, visibleSeq=42 |
| D01-F03-C03 | webgl=true, requested=plan, seq=0 | renderer=plan, visibleSeq=0 |
| D01-F03-C04 | webgl=false, requested=plan, seq=13 | renderer=plan, visibleSeq=13 |

Mount a single active rendering surface. Preserve camera target and frame when toggling views, resizing or handling context loss. Publish time, cargo and event in adjacent text. Dispose animation callbacks and scene resources before replacing a renderer. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
