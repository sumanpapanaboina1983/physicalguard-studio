# Test strategy

Run from the repository root after `npm ci`. The Playwright server starts on 127.0.0.1:4183 with its own temporary SQL store. Browser tests install separately using `npx playwright install chromium`. Set PG_CHROMIUM_PATH to an existing executable if necessary.

| Command | What it exercises |
|---|---|
| `npm run verify` | Feature and link integrity, boundaries, schema fixtures, strict typecheck, lint, starter tests, unit and contract tests, current regressions, SQL and security, connected probes, build and local artifact checks |
| `npm run test:starter` | Original starter tests including historical fixture behavior |
| `npm run test:known` | Current Studio missing proof, control loss, frozen approval and cutoff regression cases |
| `npm run test:legacy:known` | Intentionally red demonstration against the earlier untouched UI. Keep separate from the release workflow. |
| `npm run test:contracts` | Evaluate actual recordings created by the current Studio scripts in a Node VM |
| `npm run test:integration` | Real HTTP server, migration twice, conflict, concurrency, second session, expiry, restart, deletion and security errors |
| `npm run test:feature -- PG-20` | Four exact slider projections using real MuJoCo. Missing drivers elsewhere exit 2. |
| `npm run test:performance` | Local CPU evaluation distribution over 200 samples after warm-up. Optional PG_EVAL_P95_MS ceiling. No cloud cost inference. |
| `npm run test:browser:plan` | Entire Chromium suite with WebGL disabled. Includes browser worker, guided journey, diagnostics, layout and accessibility. |
| `npm run test:e2e` | Same suite with software WebGL enabled. May take several minutes. Use `npm run test:e2e -- twin.spec` for the renderer switch. |
| `npm run test:journey` | Tagged end-to-end governance and robot isolation tests |
| `npm run test:visual` | Three viewport pairs and twin divergence. Review images and traces via `npx playwright show-report`. |
| `npm run test:accessibility` | Keyboard activation, dialog, action name, Escape and axe scan of the workspace dialog |
| `npm run test:legacy -- --project=chromium` | Separate archived screen checks using port 4174 |
| `npm run test:deployment` | Local build structure only, after npm run build. Actual AWS checks remain open. |

## Visual review

Verify 390×844, 1280×800 and 1440×900 on the same renderer, font and clock. Compare the original [captures](../specifications/experience-design/screen-catalog.md) with the new report. Check focus, motion, text wrapping, label contrast, selected robot, cursor, event time, approval scope and no hidden actions. Images in the Claude export are design references. The optional PG_PIXEL_GATE=1 enables initial-screen pixel checks. Create candidate images on a pinned runner using that variable with `npm run test:browser:plan -- layout.spec --update-snapshots`. Review differences with a person before accepting or committing the snapshots. Keep the variable enabled for subsequent comparisons in the same environment.

The supplied Python suite in apps/studio/tests uses fixed waits and expects WebGL for several assertions. Its optional dependencies and raw UI server are separate. The integrated Playwright suite uses observable conditions. Tests using PG.debug for deterministic time or setup are marked by the calls in their source and remain local. Browser coverage is partial. Expand tests and independent oracles per feature before claiming acceptance.
