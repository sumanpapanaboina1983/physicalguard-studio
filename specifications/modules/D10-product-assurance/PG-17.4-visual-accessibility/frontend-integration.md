# PG-17.4 · existing user journey

**v3 handoff** · Existing source root `tests/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Extend the existing [test suites](../../../../tests/README.md). Capture a fresh result under the feature evidence path.

**Integration point** — S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Open the welcome screen in an isolated context. Use Explore and visit all six existing hashes. Re-enter with the guide and then reset.
2. Compare pixels only against a reviewed baseline for the same platform. Independent reviewer resolves intentional changes. Missing screenshots or manual sign-off leave the overall gate open.
3. Verify a single shell, visible workspace and source indicator. Back restores the old selection only in the same generation.

**Failure and return** — Clipping the decision action or dropping text alternatives fails review even with small image difference. Keep the approved baseline, fix the obstruction and recapture the same cursor and viewport for independent review.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
