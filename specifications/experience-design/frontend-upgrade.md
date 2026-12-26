# Frontend Upgrade

1. Commit or copy the last working project privately. Keep apps/studio intact during intake. Unpack a later Claude export into a temporary folder outside the repository. Inspect its file list, licenses and script sources before execution.
2. Compare index, tokens, PG.V, PG.S, data-act hooks, hash routes, original fixtures, both renderers, license and screenshots. Use tools/ui-diff.mjs with the extracted folder. A different filename can mean moved functionality. Record equivalent selectors in screen-integration-map.
3. Reconcile against references/physicalguard-studio-v3.zip as a common ancestor. Merge one component at a time into the active app. Keep working backend adapters, immutable approval logic, fixtures and tests. Do not overwrite the project, silently refresh reference images or reintroduce debug entry points into public builds.
4. For single-file React exports, inventory states and port the desired components with the current contracts. Preserve routes and original visual behavior until visual, keyboard and integration parity is demonstrated.
5. Run verify, known regressions and browser suites, compare the same event and viewport, then commit a new named checkpoint. On failure restore only the affected changed files from the last working checkpoint. Keep the original archive unchanged.
