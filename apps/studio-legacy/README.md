# PhysicalGuard Studio: UI prototype

Interactive design prototype. Plain HTML, CSS and JavaScript, no build step, no backend.
All data is synthetic. Nothing here is a physics simulation, a certification or production governance logic.

## Run
Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000`, then http://localhost:8000.
Internet is used only for the Archivo font (Google Fonts). Without it the page falls back to Helvetica or Arial.

## Files
| File | Role |
|---|---|
| `index.html` | Entry page, loads the scripts in order |
| `css/tokens.css` | Design tokens as CSS variables |
| `css/styles.css` | Layout, components, responsive rules |
| `js/fixtures.js` | Synthetic site, machines, components, capabilities, evidence, experiment presets |
| `js/engine.js` | Traces, policy decision, state, derived assurance status, guided steps |
| `js/twin.js` | 3D view (Three.js) |
| `js/plan.js` | 2D plan, also the fallback when 3D is unavailable |
| `js/ui.js` | Icons, badges, buttons, DOM patching |
| `js/views.js` | One function per screen |
| `js/app.js` | Actions, animation loop, event wiring |
| `js/three.min.js` | Three.js 0.160.0, MIT, see `js/three.LICENSE.txt` |
| `design/HANDOFF.md` | Screen map, integration boundaries, rules to keep, known limits |
| `design/screenshots/` | Real captures of this prototype at 1440 x 900 |
