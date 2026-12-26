# D00-F05 · existing user journey

**v3 handoff** · Existing source root `infrastructure/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the root scripts, local migration and preview runbook. Preserve unresolved owner checks.

**Integration point** — S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Open the welcome screen in an isolated context. Use Explore and visit all six existing hashes. Re-enter with the guide and then reset.
2. Disable authoritative paths if private transactions are unavailable. Restore the previous known-good revision on regressions and repeat the health test.
3. Verify a single shell, visible workspace and source indicator. Back restores the old selection only in the same generation.

**Failure and return** — A host without trusted transaction support blocks authorization rollout even when static hosting works. Disable writes, verify the server boundary and restore a known build before checking reachability again. A static shell may still run as a demo.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
