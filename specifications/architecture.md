# Architecture

## Running locally

The HTML Studio owns the synthetic warehouse and illustrative review. The build adds a TypeScript workspace panel. Upload is explicit and optional. The server is a modular Node application. It stores scoped diagnostic summaries in PostgreSQL. A separate worker runs a fixed MuJoCo scene. These flows have no physical actuation or release authority.

~~~mermaid
flowchart TD
 Studio["Claude Studio v3"] --> Panel["Workspace checks"]
 Studio --> Fixture["Synthetic warehouse"]
 Panel -->|Optional upload| API["Node HTTP API"]
 Panel --> Worker["MuJoCo worker"]
 API --> Guard["Validate recording"]
 Guard --> Evaluate["Compute diagnostic"]
 Evaluate --> DB["Session receipts"]
 Worker -->|Contact result| Panel
~~~

[Stack](tech-stack.md) · [HTTP and data contract](local-api.md) · [Development map](source-map.md)

## Product target and remaining work

The following design is the intended authority boundary. Each step requires its own feature evidence.
 
~~~mermaid
flowchart TD
 UI["Studio and replay"] -->|"Scoped requests"| API["Trusted application server"]
 UI -->|"Run snapshot"| Worker["Simulation worker"]
 Worker -->|"Proposals"| Check["Deterministic policy"]
 Check -->|"Allowed virtual action"| Sim["Virtual actuator"]
 Sim -->|"Observed frames"| UI
 Sim -->|"Untrusted trace"| API
 API --> Verify["Independent evaluation"]
 Verify --> Core["Assurance and gate"]
 Core --> Store["Scoped records and audit"]
 API -->|"Review and recheck"| Core
~~~

1. Guest creates an isolated server workspace from immutable seed. Server issues an opaque session. Client receives a scoped projection. All authority comes from the session and stored facts.
2. Clone an immutable configuration. Compare components and observed capabilities. Reverse-index the versioned graph. Any unknown dependency requires hold or exhaustive evaluation.
3. Freeze run snapshot, seed, controller, policy, environment and observation schema. A controller proposes, a deterministic interceptor checks scope and a virtual actuator executes allowed steps. Record proposals, decisions and observations distinctly.
4. Render only observed frames. Browser observations are untrusted. The server validates ordering, provenance and versions, recomputes assertion predicates from observations and requires an independent trusted replay or explicitly low-trust demo classification. Replay of client input alone cannot establish physical truth.
5. Resolve evidence suitability per scope. Recompute gate server-side. In one transaction lock the relevant head, recheck version and time, write decision, exact passport and audit, then expose a read model. Idempotency protects repeated confirmation. Runtime validity is recomputed at use.
6. Reset rotates workspace identity and cancels pending work. Reject late writes by scope and generation. Make cloud, simulation and AI implementations replaceable via adapters.

## Data placement
Prefer PostgreSQL for transactional versions and joins if D00-F05 proves a protected server route. Use memory first for headless testing. Store bounded traces by run and sequence. Separate large artifacts behind scoped references only after costs and permissions are verified. Avoid high-frequency cloud writes per frame. Keep generated client Data API access away from private decision tables. Deploy only the reviewed app output, excluding references, evidence, fixtures with private data and debug APIs.
