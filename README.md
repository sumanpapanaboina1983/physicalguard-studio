# PhysicalGuard Studio · Engineering Kit 3.0

A controller upgrade lets Atlas open a restricted warehouse fixture. Can the team prove a new control blocks that action while ordinary deliveries still work? Use the guided Studio to compare versions, investigate the change, test a control, issue a simulation-only approval and challenge it when conditions change.

**Start with the root folder `physicalguard/` in Claude Code.** The latest Claude Studio is the default. Its warehouse uses synthetic trajectories. The server and a separate physics worker are working engineering examples. No robot, AWS credentials, Python environment, Docker or AI model is needed for the default path.

## Start locally

Use Node 24.12 or later in the 24 series and npm 11. The tested runtime is pinned in `.nvmrc`. Extract to a short path on Windows to accommodate the nested guides.

~~~sh
npm ci
npm run dev
~~~

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). Use that exact host. The first run compiles the bridge, copies assets and migrates the embedded database. Allow a few seconds. Stop with Ctrl+C. Restart after code changes. Only one process should own the embedded data directory. `npm run dev:memory` creates a temporary database instead. `npm run dev:legacy` runs the first Studio independently on port 4174.

## Try the connected path

1. Choose the guided journey. Follow the prompts to compare a controller upgrade, inspect the new capability and bind CTRL-03. Run the required experiments and inspect the benchmark.
2. Acknowledge the simulated review and challenge the approval in Warehouse B. Observe the original scope. This journey uses the browser fixture.
3. Open **Workspace → Engineering checks → Check latest run**. This sends that recording to the local API for a separate diagnostic. Select **Saved checks**, reload, then reopen Workspace. A repeated identical upload returns the same receipt in this session.
4. Choose **Run physics check**. A separate worker advances a MuJoCo slider for two seconds of simulated time. It reports 101 samples and whether contact occurred. The slider has no effect on the warehouse or approval.
5. **Clear saved checks** deletes this server session. **Reset workspace** separately resets the tab. A normal reload discards fixture changes. Saved summaries remain readable in this browser until deletion or session expiry.

## Engineering map

| Location | What you use it for |
|---|---|
| [CLAUDE.md](CLAUDE.md) | Instructions and a prompt for one feature at a time |
| [specifications](specifications/README.md) | D00–D10, 83 work packets, 498 acceptance criteria and 366 example cases |
| [Source map](specifications/source-map.md) | Each feature’s owner, UI view, implementation order and driver status |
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

## AWS Amplify deployment status

A real AWS Amplify Gen 3 app, `physicalguard-preview`, is deployed with the static Studio UI **and** the real `apps/api` server behind it, backed by Amplify Gen 3's own managed Postgres (`npm run stage:app` → `dist/amplify-app`) — not a demo-data-only static preview. Deployment `rkp3iuqvzm` is live at `https://preview-amyo--physicalguard-preview.amplify.app`. Verified against the real public URL with two independent, signed-out clients each creating their own session and reading only their own workspace (D00-F05); see its evidence report for the full walkthrough.

**It is deliberately private right now**, gated behind AWS sign-in (Amplify Gen 3 access control, IAM Identity Center, scope `all`) so it is not publicly reachable before the hackathon submission is ready. An anonymous request gets a `302` to AWS sign-in, not the site.

To open it for submission (no confirmation prompt — every deployment in the environment becomes public immediately):

~~~sh
aws amplifygen3 access-control disable --env preview --profile YOUR_AWS_PROFILE
~~~

To re-gate it afterward:

~~~sh
aws amplifygen3 access-control enable --env preview --profile YOUR_AWS_PROFILE
~~~

Full command log, the exact diff, and the AWS org policy history behind this (including how an earlier Service Control Policy block on `amplifygen3:*` was found and later lifted) are in [evidence/hackathon-compliance/3.0.0/D00-F02/verification-report.md](evidence/hackathon-compliance/3.0.0/D00-F02/verification-report.md), [evidence/feature-verification/3.0.0/D00-F05/verification-report.md](evidence/feature-verification/3.0.0/D00-F05/verification-report.md) and [specifications/hackathon/aws-pending-actions.md](specifications/hackathon/aws-pending-actions.md). `infrastructure/aws/amplify.jsonc` holds the app's persistent identity so `npm run stage:app` never orphans it; `infrastructure/aws/bootstrap.sh` replays the whole setup (IAM user, build, backend, access control, environment variables) idempotently for a fresh AWS account.

[Technology decisions](specifications/tech-stack.md) · [Local API](specifications/local-api.md) · [Hackathon evidence](specifications/hackathon/evidence-index.md) · [AWS preview runbook](infrastructure/aws/README.md)

The repository is a private development baseline. Public hosting, costs, toolkit usage, production controls and entry submission require actual verification. Do not publish the entire kit as a website.
