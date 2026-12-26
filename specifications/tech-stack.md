# Selected stack · v3.0

The product contracts are portable. This implementation chooses one concrete development stack. [ADR-006](research-and-decisions/architecture-decisions/ADR-006.md) records tradeoffs. See package-lock.json for transitive pins.

| Area | Decision | Boundary |
|---|---|---|
| Workspace | Node 24.24.0, npm 11.21.3, npm workspaces, TypeScript 5.9.3 in strict mode | ESM with erasable types. Node runs TS directly. tsc checks without emitting. |
| UI | Existing Claude browser application, HTML, CSS, JS, bundled Three.js, SVG plan, local Archivo font | Keep its hash routes and view functions. TypeScript bridge compiled by esbuild 0.28.2. No framework migration. |
| API | One Node HTTP application, same-origin versioned JSON, opaque HttpOnly session | No browser credentials for SQL. Session isolation for diagnostics only. |
| Persistence | PGlite 0.6.4 for one local process, PostgreSQL 17 through pg 8.23.1 for a server | Shared migration and transaction port. Use PostgreSQL 17 for compatibility checks. |
| Simulation | MuJoCo 4.2.0 via official npm WASM binding, dedicated module worker | Selected engine for the measurable probe. Keep warehouse synthetic until integration and fidelity gates pass. ROS 2 and Open-RMF remain future connections. |
| Policy and assurance | Pure functions, explicit version and evidence inputs | Diagnostic evaluation is present. Trusted review transactions remain product work. |
| Assistance | Typed advisor, offline template today, Amazon Bedrock as the target model adapter | No model key or external invocation. Constrain sources, require provenance and exclude authority. |
| Delivery | AWS Amplify hosting target with AWS Agent Toolkit workflow, PostgreSQL and trusted same-origin API target | Staging recipe is for static UI review. Server packaging, eligible plan, private data access and public proof are D00-F05 gates. |
| Quality | Node test runner, Playwright 1.62.1, axe 4.14.1, Biome 2.6.12, GitHub Actions definition | Local checks are runnable. Cloud CI and human visual acceptance are separate. |

## Dependency rules

The public entry of each library is src/index.ts. Import through `@physicalguard/<name>`. Apps compose adapters and domain packages. Adapters implement ports. Domain packages import domain packages only. The contract package owns shared shapes. `npm run boundaries` checks declared internal package edges, TS imports, relative path escapes and cycles. The preserved browser scripts and legacy .mjs utilities need separate review.

Server code reads process environment at startup. Use npm run dev from the root. The embedded DB is single-owner, so stop the server before a manual migration. Unit and browser runs are isolated. No secret is embedded into a browser bundle.
