# Applications

| Workspace | Purpose |
|---|---|
| [studio](studio/README.md) | Unchanged new Claude export plus workspace manifest. Its own README describes standalone use. [Design handoff](studio/design/HANDOFF.md) |
| [studio-legacy](studio-legacy/README.md) | Earlier v2 kit frontend, preserved and runnable on its own |
| bridge | main.ts binds opt-in checks to V.dlgWork. worker.ts calls the independent MuJoCo scene. No direct source edits in either export. |
| api | src/main.ts starts SQL and HTTP. src/server.ts handles static files, JSON, scoped access and bounded requests. src/parse.ts checks the diagnostic subset. |

The integrated build copies scripts and styles to dist/studio, then adds one bridge script tag to the copied HTML. All Studio credentials and release decisions remain illustrative. Read the [screen integration map](../specifications/experience-design/screen-integration-map.md) before editing a view. For a replacement export, compare files and verify the workspace dialog hook, #guideGo and pg-run/1.
