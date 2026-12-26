# PhysicalGuard Studio v3: interactive prototype

Plain HTML, CSS and JavaScript. No build step, no backend, no outside requests.
Everything is synthetic. This is not a physics simulator, a certification or production governance logic.

## Run
Open `index.html`, or serve the folder: `python3 -m http.server 8000`, then http://localhost:8000

## Reset
Workspace, then Reset workspace. State lives in the browser tab only.

## Test
`pip install playwright && playwright install chromium`, serve the folder, then `python3 tests/acceptance.py http://127.0.0.1:8000/`

## Source
| File | Role |
|---|---|
| `js/fixtures.js` | Synthetic site, machines, assumptions, evidence, environments, presets |
| `js/engine.js` | State, policy decision, evidence applicability, standing, release, graph, guided steps, floor session |
| `js/runs.js` | **Run format**: scope, fixture adapter, recording importer, evaluator, Lab clock |
| `js/catalog.js` | 32 executable scenarios, selection, suite queue, coverage, benchmark |
| `js/twin.js`, `js/plan.js` | 3D warehouse and machine stand, 2D plan and fallback |
| `js/ui.js` | Icons, badges, buttons, DOM patching |
| `js/views*.js` | Screens: shell, mission, incident, dialogs / machines / lab and validation / policy, assurance, evidence |
| `js/app.js` | Actions, animation loop, event wiring |
| `css/tokens.css`, `css/styles.css` | Tokens, layout |

## Third party
Three.js 0.160.0, MIT, `js/three.LICENSE.txt`. Archivo, SIL OFL 1.1, `css/archivo.OFL.txt`.
