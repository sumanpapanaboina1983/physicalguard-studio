# PG-16 · existing user journey

**v3 handoff** · Existing source root `packages/experiments/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

**Integration point** — S10 · #lab → Validation → Benchmark in js/views-lab.js V.vBench with js/catalog.js. Pin the comparison scope and distinguish the demo catalog from real test timings.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Open Lab, Validation, Benchmark. Inspect the frozen scope, both result columns and the details for one excluded or failed case.
2. Calculate 100 times the count difference divided by the full count only when valid. The fixture uses minus one for suppressed output. Show unavailable in Studio. Never equate test-count reduction to time saved.
3. Show comparable input facts, raw counts, coverage mismatches and reasons for any suppressed percentage. Keep denominators visible.

**Failure and return** — Remove one mandatory affected ID to force failure even if both gates held. Empty reference shows N/A. Suppress reduction, link the missed IDs and correct the selector. Rerun both branches with identical verified inputs.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
