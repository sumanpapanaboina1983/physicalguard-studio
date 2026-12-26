# Verification record · engineering kit 3.0

Prepared on December 25, 2026. This records local engineering checks. No product feature, contest entry, production deployment or robot safety claim is signed off here.

## Scope of the checks

| Surface | Checks |
|---|---|
| Archive integrity | 64 files in the uploaded Studio and 22 in the earlier export compared with SHA-256 inventories. Both original ZIP files remain under references. Only the workspace manifests are added to those folders. |
| Specification continuity | 83 implementation packets across 11 modules, 498 acceptance criteria, 366 example rows, 166 positive operation-schema examples and 1,104 malformed variants. Check relative links with npm run links. |
| Local pipeline | Node 24.24.0, npm 11.21.3. npm run verify checks imports, lint, types, 32 original starter tests, seven unit and contract tests, four current regressions, three integration and security tests, 44 feature examples and a local build test. |
| SQL | Embedded PGlite migration and file reopen. A separate PostgreSQL 17.12 process exercised the same migration, simultaneous HTTP submissions, conflict rollback, receipt isolation and session deletion. The Docker Compose recipe and hosted database were not run. |
| Simulation | Four PG-20 cases run against the real WASM binding. In the fixed slider sample the first contact interval ends at 1,020 ms, with the center at about 0.494 m after 2,000 ms. Tolerances apply only to this geometry. Browser worker and Node execution checked separately. |
| Browser | Headless Chromium with a supplied executable path. Eleven integrated 2D-mode tests including the presenter, guide, session persistence through page reload, worker, restricted scope, registry, cutoff, robot isolation, keyboard and axe dialog check, and visual layouts. Separate software WebGL checks exercised the robot inspector and the transition between twin and plan. |
| Performance | Local diagnostic timing sample via npm run test:performance. No measured cloud latency, accuracy, real-world safety or cost result is inferred. |
| Preview | Local static preview staged from an allowlist. The preview omits the local server, bridge, worker and development hook. No public endpoint or AWS infrastructure was created. |

## How to interpret a pass

The nine connected feature drivers cover D00-F01, PG-06.4, PG-10.1, PG-11.3, PG-16, PG-18.4, PG-20, RT-02 and RT-03. The remaining 74 have test specifications and blocked focused runners. The conformance suite exercises narrow projections. A full feature also needs persistence, real consumer behavior, failure handling, independent evidence and the applicable release gates.

The earlier Studio still has its historical failing assertions under npm run test:legacy:known. The active Studio passes the four focused regression checks. The original optional Python suite did not complete cleanly on the test host. With slow software rendering it missed fixed-delay UI updates and timed out in presenter mode. Forced 2D passed those checks but could not execute its 3D assertions. The new condition-based Playwright tests exercise those paths separately. The complete Python suite, full WebGL run, full accessibility audit, cross-browser coverage and human-approved pixel baselines remain open. See [test strategy](tests/README.md).

The local page keeps the original UI and uses a separate layout override for desktop plan-view welcome text. The raw export is unchanged. Source ZIPs, captures and local test results do not count as live Amplify evidence. The ten pre-entry register checks start unresolved. Verify the actual contest rules, installation, tool use, public availability, rights, runtime cost and submissions before declaring readiness.
