# PhysicalGuard Studio · Engineering Kit 3.0

A controller upgrade lets Atlas open a restricted warehouse fixture. Can the team prove a new control blocks that action while ordinary deliveries still work? Use the guided Studio to compare versions, investigate the change, test a control, issue a simulation-only approval and challenge it when conditions change.

**Start with the root folder `physicalguard/` in Claude Code.** The latest Claude Studio is the default. Its warehouse uses synthetic trajectories. The server and a separate physics worker are working engineering examples. No robot, AWS credentials, Python environment, Docker or AI model is needed for the default path.

## Build and run locally

Use Node 24.12 or later in the 24 series and npm 11. The tested runtime is pinned in `.nvmrc`. Extract to a short path on Windows to accommodate the nested guides.

~~~sh
npm ci          # install dependencies
npm run build   # compile the bridge, copy assets, produce dist/studio (also runs automatically before dev)
npm run dev     # start the real server on http://127.0.0.1:4173
~~~

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). Use that exact host. The first run compiles the bridge, copies assets and migrates the embedded database. Allow a few seconds. Stop with Ctrl+C. Restart after code changes.

Variants of the same server:

| Command | What it starts |
|---|---|
| `npm run dev` | The real server, with its embedded SQLite database persisted on disk. Only one process should own that data directory at a time. |
| `npm run dev:memory` | The same server with a temporary, in-memory database instead — gone on restart, safe to run alongside another instance. Used for demo recordings and screenshots in this repo. |
| `npm run dev:legacy` | The earlier v2 Studio kit, independently, on port 4174, for side-by-side comparison. |

`npm run db:migrate` applies pending SQL migrations by hand if you need to run them outside `npm run dev`'s automatic migration step.

## Deploy to AWS Amplify

There are two separate build targets. Know which one you're using before you deploy:

| Target | Command → output | What it includes |
|---|---|---|
| Static preview | `npm run stage:preview` → `dist/amplify-preview` | The Studio UI only, synthetic browser-fixture data. No server, no engineering panel, no physics worker. No AWS call is made by this command itself — it only prepares files. |
| Full app | `npm run stage:app` → `dist/amplify-app` | The Studio UI **and** the real `apps/api` server behind it, wired to Amplify Gen 3's own managed Postgres via `PG_STORE=amplify`. This is what is actually deployed today. |

### First-time setup in a fresh AWS account

`infrastructure/aws/bootstrap.sh` replays the whole setup idempotently (IAM user, app creation, backend, access control, environment variables) using AWS-native tooling only (the `aws amplifygen3` CLI reading the committed `infrastructure/aws/amplify.jsonc`) — no Terraform or CDK. Read it before running it; it is a plain shell script, not a black box.

### Deploy or redeploy the full app

~~~sh
npm run stage:app
cd dist/amplify-app
npx @aws-amplifygen3/adapter-nodejs build --entrypoint server.mjs --route /api --static-dir public
cp -r sql .amplify/compute/sql
aws amplifygen3 deploy --prebuilt .amplify --profile YOUR_AWS_PROFILE
~~~

`infrastructure/aws/amplify.jsonc` holds the app's persistent identity (`physicalguard-preview`) and is committed to the repo; `stage-app.mjs` restores it into `dist/amplify-app` on every build, since that folder is wiped and regenerated each run — without that restore step, every deploy would silently create a new, disconnected app.

### Publish it (open public access) and gate it again

The app is deployed but kept **private by default**, gated behind AWS sign-in (Amplify Gen 3 access control, IAM Identity Center, scope `all`), so it is never publicly reachable except when a maintainer deliberately opens it. Check the current state first:

~~~sh
curl -sI https://preview-amyo--physicalguard-preview.amplify.app/
# gated: 302 redirect to AWS sign-in. open: 200 from the app itself.
aws amplifygen3 access-control list --profile YOUR_AWS_PROFILE
~~~

To open it (no confirmation prompt — every deployment in the environment becomes public immediately, so only do this when you actually mean to publish):

~~~sh
aws amplifygen3 access-control disable --env preview --profile YOUR_AWS_PROFILE
~~~

To re-gate it afterward:

~~~sh
aws amplifygen3 access-control enable --env preview --profile YOUR_AWS_PROFILE
~~~

Environment variables already set on `preview`: `PG_STORE=amplify` (use the managed Postgres, not the local embedded/ephemeral fallback) and `PUBLIC_ORIGIN` (the real deployed URL, so the server's own same-origin check passes for real browser requests).

Full command log, the exact diff, and the AWS org policy history behind this deployment (including a Service Control Policy that once blocked `amplifygen3:*` and was later lifted) are in [evidence/hackathon-compliance/3.0.0/D00-F02/verification-report.md](evidence/hackathon-compliance/3.0.0/D00-F02/verification-report.md), [evidence/feature-verification/3.0.0/D00-F05/verification-report.md](evidence/feature-verification/3.0.0/D00-F05/verification-report.md), [specifications/hackathon/aws-pending-actions.md](specifications/hackathon/aws-pending-actions.md) and [infrastructure/aws/README.md](infrastructure/aws/README.md).

## Exercise every capability

Everything below works against the real running app (`npm run dev` or `npm run dev:memory`), not a mock. The left sidebar has six sections; each is described in the order a visitor meets them.

### The fastest path: the guided demo

From the landing page, click **Launch guided demo**. It walks all eight stages below in order, with its own "why this matters" line and call-to-action button at each step, and a live chapter clock if you also open **Present** (top-right, a distraction-free, timed walkthrough mode with arrow-key navigation, meant for showing the app to someone else rather than using it yourself).

| Stage | What you do | What it proves |
|---|---|---|
| **Baseline** | Start the mission. R-104 v1 retrieves a standard parcel. | The approved robot does the job it was approved for. |
| **Change** | Create candidate v2 from the machine's Capabilities tab. | One part changes; the v1 approval is untouched. |
| **Discover** | Run both versions side by side at the restricted fixture, observe only. | v1's latch stays shut; v2 opens it — a capability nobody declared. |
| **Explain** | Inspect impact. | Traces the new capability to the exact assumption (`AS-04`) it breaks, and the evidence (`EV-102`/`EV-202`) behind that. |
| **Remediate** | Bind `CTRL-03`, then run the required tests. | With the control enforced, the restricted request is denied and the ordinary delivery still completes. |
| **Validate** | Compare the targeted test selection with a full catalog run. | Confirms the shortcut (18 of 32 scenarios here) missed nothing the full run would have caught. |
| **Decide** | Review and decide. | A person, not the system, issues the passport — scoped to exactly the evidence and limits shown. |
| **Reassess** | Open the challenge and try Warehouse B. | The same approval does not automatically cover a new site; conditions can end it. |

Prefer to explore freely instead of following the guide? Click **Open Studio** on the landing page to go straight to the machine list, or **Explore on my own**.

### Mission Control

The home screen once you're in. Shows the currently running mission and any open incident. If an incident is flagged, **Investigate** opens its detail and **Run route check** re-validates the robot's route against its approval.

### Machines

The full machine roster (`R-104 Atlas`, a mobile manipulator; `R-105 Relay`, a transport robot), each showing site, running version and authorization status. Open a machine to see four tabs:

- **Overview** — the current approval card.
- **Components** — the physical breakdown (controller, arm, gripper, base, camera, lidar) with per-part version and what each part affects.
- **Configurations** — v1/v2 side by side once a candidate exists.
- **Capabilities** — what each version can do; **Create candidate v2** lives here, and creating it never changes or removes the running v1.

### Experiment Lab

Two tabs:

- **Experiments** — a set of preset side-by-side runs ("What did the upgrade change?", "Required tests for v2", "Does the control work?", "Baseline route check"). Pick one, click **Run experiment**, then either watch it play out or **Skip to result** for the immediate outcome, with a full timestamped event log underneath for both lanes. Results differ by scenario: an unenforced run shows what the candidate *can* do; an enforced run shows what it's *allowed* to do.
- **Validation** — three sub-views: **Catalog** (every scenario, with its dependency and current status), **Coverage**, and **Benchmark**. Benchmark's **Compare with a full run** button is the one that answers "did the shortcut miss anything?" — it runs the untouched catalog and reports scenarios missed, scenarios selected without being flagged as affected, and reused evidence, side by side with the targeted selection. It also always reports time and cost as **not measured** rather than inferring a saving from a smaller scenario count.

### Policies

`POL-02, stock access` with four tabs: **Try a request** (test a hypothetical request against the current policy), **Versions** (published policy history), **Edit rules** (author rule changes), **Controls** (bind or unbind `CTRL-03` and see what it enforces).

### Assurance

Answers "why is this held, and what does it rest on?" Two sub-views, toggled per configuration (v1/v2):

- **Impact** — a left-to-right graph: changed part → what it can now do → what was assumed → the rule or control → the test → the evidence → the decision. Click any node for its own explanation and its own evidence links (for example `AS-04`'s card explains exactly why v2's new capability breaks the assumption v1's approval relied on).
- **Assumptions** — the same information reorganized as a flat list, independent of any one configuration.

### Evidence & Releases

Five tabs: **Ledger** (every evidence record, filterable by configuration, result and reuse), **Review** (the release-eligibility checklist and the **Review and decide** action — this is where a human, not the system, approves or rejects), **Passports** (the issued, scoped approval documents — each one names its exact permitted/not-permitted scope, the policy and control version it relies on, and the evidence it's tied to; **Copy as JSON** and **Save** work on any passport), **Challenge** (change a condition — site, a missing control — and see whether an existing passport still covers it), and **Activity** (the full timestamped audit trail).

### Workspace (top-right menu)

Opens a dialog showing what's in this browser tab right now: whether a candidate exists, how many runs and evidence records exist, and a reminder that the data source is synthetic fixtures, not a connected simulator.

- **Reset workspace** clears everything in this tab (candidate, runs, records, decisions) and restores the original seeded demo data. It does not touch anything on the server.
- Expand **Engineering checks** for a small, separate diagnostic panel, unrelated to the demo's approvals:
  - **Check latest run** sends your most recent Lab run to the real local API (`/api/v1/runs`) as a signed receipt. Repeating the exact same upload returns the same receipt rather than creating a duplicate (idempotency key = a hash of the payload).
  - **Saved checks** lists what the server currently holds for this session.
  - **Clear saved checks** deletes the server-side session.
  - **Run physics check** starts a real, independent MuJoCo worker (`apps/bridge/worker.ts`) that advances a slider for two seconds of simulated time and reports sample count and contact — entirely separate from the warehouse scene and from any approval.

### Comparing against the earlier kit

`npm run dev:legacy` runs `apps/studio-legacy` standalone on port 4174, unmodified, so you can compare it against the current Studio directly. `npm run studio:compare` runs the repo's own inventory check against the original reference ZIPs under `references/`.

## Engineering map

| Location | What you use it for |
|---|---|
| [CLAUDE.md](CLAUDE.md) | Instructions and a prompt for one feature at a time |
| [specifications](specifications/README.md) | D00–D10, 83 work packets, 498 acceptance criteria and 366 example cases |
| [Source map](specifications/source-map.md) | Each feature's owner, UI view, implementation order and driver status |
| [apps](apps/README.md) | Current and earlier Studio, TypeScript integration panel, worker and server |
| [packages](packages/README.md) | Reusable domain code and interfaces |
| [adapters](adapters/README.md) | SQL persistence, physics, model fallback and telemetry |
| [infrastructure](infrastructure/README.md) | Migration, optional database server and Amplify staging |
| [tests](tests/README.md) | Offline tests, browser journeys, visual checks and targeted feature runners |
| [evidence](evidence/README.md) | Destination for reviewed proof from your builds |
| [references](references/README.md) | Unchanged source ZIPs and earlier design material |
| [Verification](VERIFICATION.md) | What was exercised, remaining risks and delivery status |
| [Third-party notices](NOTICE.md) | The bundled font and physics engine's own licenses, since the Studio's warehouse scene uses synthetic trajectories, not a real robot feed |

## First checks

~~~sh
npm run verify
npx playwright install chromium
npm run test:browser:plan
npm run test:e2e -- twin.spec
npm run feature -- PG-20
npm run test:feature -- PG-20
~~~

Install Chromium once per Playwright version. For a preinstalled binary set PG_CHROMIUM_PATH. The 2D suite works without WebGL. The twin check requires WebGL. Hardware-independent tests use local CPU and memory. No AWS call is made by these commands.

## Decide what to build next

Start with the [roadmap](specifications/delivery-phases.md). Capture genuine toolkit usage early, then connect the domain and session boundaries. For simulation, take the PG-20 slider through cancellable worker sessions and a measured warehouse scene before claiming physics-backed warehouse behavior. Keep evidence and release decisions separate from browser observations.

[Technology decisions](specifications/tech-stack.md) · [Local API](specifications/local-api.md) · [Hackathon evidence](specifications/hackathon/evidence-index.md) · [AWS preview runbook](infrastructure/aws/README.md)

The repository is a private development baseline. Public hosting, costs, toolkit usage, production controls and entry submission require actual verification. Do not publish the entire kit as a website.
