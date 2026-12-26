# AWS delivery and proof

## Available now

`npm run stage:preview` creates `dist/amplify-preview` from the new Claude UI, including local assets and licenses. The local debug export is stripped. This static review build has synthetic data only. It excludes the API, engineering panel and WASM worker. No AWS call occurs. The sample [amplify.yml](amplify.yml) is supplied here for review, outside auto-discovery at the repository root. Set the build image to the Node and npm versions in the root manifest. Reproduce locally before activating any hosting path.

## Deployed: Amplify Gen 3 app `physicalguard-preview` (private, gated)

Step 3 of the plan below is done for real, not just reproduced locally. `amplify.jsonc` (committed here, restored into `dist/amplify-preview` by `stage.mjs` on every build since that folder is wiped each run) is the app's identity. Current state:

- App: `physicalguard-preview`, region `us-east-2`, environments `preview` and `production`.
- Last deployment: `3tdrmfp7bs`, URL `https://preview-amyo--physicalguard-preview.amplify.app`.
- Access control: **enabled** on `preview` (IAM Identity Center, scope `all`) — not publicly reachable. This is intentional: the submission isn't ready yet. Confirm with `curl -sI <url>` (expect `302` to AWS sign-in) or `aws amplifygen3 access-control list --profile pg-personal`.
- To redeploy after a Studio change: `npm run stage:preview && (cd dist/amplify-preview && aws amplifygen3 deploy --prebuilt . --profile pg-personal)`.
- To open publicly for submission (HC05): `aws amplifygen3 access-control disable --env preview --profile pg-personal` — no confirmation prompt, takes effect immediately.

Full command log and the AWS org policy history (an earlier Service Control Policy denied `amplifygen3:*`; later lifted, re-verified live): [evidence/hackathon-compliance/3.0.0/D00-F02/verification-report.md](../../evidence/hackathon-compliance/3.0.0/D00-F02/verification-report.md).

## D00-F01 through D00-F05

1. Start with the [contest register](../../specifications/hackathon/register.json), [official reference](../../specifications/hackathon/official-rules-reference.md) and [source check](../../specifications/hackathon/v2-source-check.md). Verify eligibility and current requirements privately. Record dates, applicable plan, account permissions, region and cost limits. Keep public posts distinct from private proof.
2. Follow the [AWS agent workflow](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-with-ai-agents.html). In the approved environment, verify the toolkit installation and install the Amplify skill using `aws agent-toolkit add-skill --skill-name aws-amplify` per that workflow. Record the actual version, redacted installation output, a real task prompt, skill invocation, reviewed code diff and resulting deployment identifiers. Installation alone proves no usage.
3. Use a project-specific preview and the Amplify workflow to prove static delivery. Validate signed-out access, local assets and deep links. Preview-only status cannot establish the integrated server works.
4. Target Amplify hosting and a trusted same-origin server boundary for /api/v1. Prove protected server execution, cookie forwarding, private PostgreSQL transactions and bounded requests against the [local contract](../../specifications/local-api.md). A generated browser data API cannot be trusted to make release decisions. The current loopback process is a local runtime. Confirm the supported runtime and account plan before selecting the cloud server adapter. If a separate API or database is needed, verify the applicable contest scope and cost first. Keep the path blocked until it works in an approved preview.
5. Build the reviewed integrated client separately from the static recipe. Remove development hooks, configure script policy on page and worker independently, verify WASM MIME and apply backward-compatible database changes. Record the exact release revision and restore point. Prove two sessions cannot read each other's data, verify request retries and expiry, run the judge journey, and measure cold starts, asset transfer and actual charges.
6. On rollback restore the prior artifact and its compatible server revision. Stop writes if the schema is incompatible. Test recovery in preview before approving release. Keep the earlier deployment ID and a redacted rollback log.
7. Complete real proof, rights and owner review via the [checklist](../../specifications/hackathon/submission-readiness-checklist.md). `npm run compliance` checks pre-entry fields. After actual submission use `npm run compliance -- --receipt`. No local success can attest eligibility, a public URL, costs or registration.
