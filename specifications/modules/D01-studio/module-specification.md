# D01 Studio

**Owner in the journey** — Studio user. Keep the existing visually rich Studio usable across guided and independent journeys.

## Contract and boundary
Preserve the original navigation, semantic controls, visual tokens and reversible user navigation. Work primarily under `apps/studio`. Shared schemas live under packages/contracts. Consult [service boundaries](../../integration-contracts.md) and the [implementation order](../../implementation-roadmap.md) before starting. File order expresses ownership, not execution sequence.

| Feature | Priority | Component | Depends on |
|---|---|---|---|
| [D01-F01](../../modules/D01-studio/D01-F01-design-system.md) | P0 | TokenTheme | D00-F03 |
| [D01-F02](../../modules/D01-studio/D01-F02-application-shell.md) | P0 | StudioRouter | D01-F01, D00-F07 |
| [D01-F03](../../modules/D01-studio/D01-F03-simulation-workspace.md) | P0 | TwinViewport | D01-F02, PG-20 |
| [D01-F04](../../modules/D01-studio/D01-F04-fleet-map-inspector.md) | P0 | FleetInspector | D01-F03, PG-07 |
| [D01-F05](../../modules/D01-studio/D01-F05-comparative-visualization.md) | P0 | DivergenceViewer | D01-F03, PG-24 |
| [D01-F06](../../modules/D01-studio/D01-F06-assurance-graph-visualization.md) | P0 | GraphInspector | D01-F02, PG-06.1 |
| [D01-F07](../../modules/D01-studio/D01-F07-command-center.md) | P0 | StatusOverview | D01-F04, D08-F07 |
| [D01-F08](../../modules/D01-studio/D01-F08-guided-demo.md) | P0 | JourneyController | D01-F05, D01-F06, PG-11.3, PG-16, D01-F07 |

## Integration exit
- D01-F01 · Held, eligible and approved remain distinct without color at 200% zoom.
- D01-F02 · An evidence drill-down returns to the same version and selected row after Back.
- D01-F03 · Switching from 3D to plan at the latch event shows the same pose and cargo.
- D01-F04 · Selecting Relay changes route and inspector without changing Atlas mission or counting v2 twice.
- D01-F05 · At 1280×800 the latch difference and policy verdict are readable above the fold.
- D01-F06 · Selecting AS-04 highlights CAP-07, CTRL-03 and RT-2 with matching list IDs.
- D01-F07 · A held candidate increases held count while fleet count stays two.
- D01-F08 · A signed-out visitor completes upgrade, discovery, remediation, benchmark, review and Warehouse B challenge.

Collect per-feature verification and replay the negative cases in a clean scope. Report deferred optional items separately. A passing module cannot override a failed cross-module release gate.

## v2 implementation guides

| Feature | Primary target | Decision examples |
| --- | --- | --- |
| [D01-F01](../../modules/D01-studio/D01-F01-design-system/README.md) | apps/studio/css/tokens.css and js/ui.js | 5 |
| [D01-F02](../../modules/D01-studio/D01-F02-application-shell/README.md) | apps/studio/js/views.js with js/app.js and css/styles.css | 4 |
| [D01-F03](../../modules/D01-studio/D01-F03-simulation-workspace/README.md) | apps/studio/js/views.js with js/app.js and css/styles.css | 4 |
| [D01-F04](../../modules/D01-studio/D01-F04-fleet-map-inspector/README.md) | apps/studio/js/views.js with js/app.js and css/styles.css | 4 |
| [D01-F05](../../modules/D01-studio/D01-F05-comparative-visualization/README.md) | apps/studio/js/views.js with js/app.js and css/styles.css | 4 |
| [D01-F06](../../modules/D01-studio/D01-F06-assurance-graph-visualization/README.md) | apps/studio/js/views.js with js/app.js and css/styles.css | 4 |
| [D01-F07](../../modules/D01-studio/D01-F07-command-center/README.md) | apps/studio/js/views.js with js/app.js and css/styles.css | 4 |
| [D01-F08](../../modules/D01-studio/D01-F08-guided-demo/README.md) | apps/studio/js/views.js with js/app.js and css/styles.css | 4 |
