# AWS — pending actions (you, not Claude)

**Update, 2026-12-26, later the same day: the SCP deny itself is lifted.** `aws amplifygen3 app list --profile pg-personal` now succeeds live ("No apps found in this account and region."), re-verified twice independently. The account is still inside the same AWS Organization, so this wasn't a re-platforming — something (most likely the new "project" experience setup at settings.aws.com) actually detached or edited the blocking SCP. Amplify Gen 3 is unblocked; the Gen 2 workaround below is no longer required, though it remains a valid fallback if the deny ever reappears. Full log: [D00-F02 verification report, "Update" section](../../evidence/hackathon-compliance/3.0.0/D00-F02/verification-report.md).

Previously resolved 2026-12-26 by switching tracks (superseded by the above). Full technical detail and command log: [D00-F02 verification report](../../evidence/hackathon-compliance/3.0.0/D00-F02/verification-report.md).

## History (for context, no longer actionable)

Account `826997324032` (`pg-personal` profile, IAM user `suman_aws_amplify`) sits inside AWS Organization `o-b07tr7ib6g`. A Service Control Policy (`p-iflb73g0`) attached at the org's management account (`247577700834`) denies all `amplifygen3:*` actions on the member account. Confirmed live via `aws organizations describe-organization --profile pg-personal`.

Root access to `247577700834` could not be established: the email on file for its root user (`sumanpapanaboina4tech@gmail.com`, per AWS's own org metadata) resolved at sign-in to a *different*, unrelated account (`402398594936`, an India-registered account, since closed). The account likely originated through AWS Builder ID / a managed "new AWS experience" onboarding flow rather than a self-service signup, so the org's management account may not be one the user ever held direct root credentials for.

## What's actually blocked vs. open (verified live, 2026-12-26)

Probed directly against `826997324032` with `pg-personal`:

| Action | Result |
|---|---|
| `amplifygen3:*` (Amplify Gen 3) | ❌ Denied by SCP |
| `amplify:*` (classic Amplify, Gen 2 — `amplify list-apps`) | ✅ Allowed |
| S3, Lambda, CloudFormation, API Gateway, DynamoDB | ✅ Allowed |
| IAM user `suman_aws_amplify` | Has `AdministratorAccess` + `AdministratorAccess-Amplify` attached |

Only the `amplifygen3:*` namespace is restricted. Everything Amplify **Gen 2** needs (`amplify/backend.ts`, `npx ampx`, CloudFormation/Lambda/DynamoDB under the hood) is unaffected.

## Decision

Build and deploy on **Amplify Gen 2** on account `826997324032`, not Gen 3. Checked `specifications/hackathon/official-rules-reference.md` and `compliance-checklist.md`: the competition requires proof of installing/using the `aws-amplify` skill via the AWS Agent Toolkit and an actual public Amplify front-end deployment — it names Amplify generically, not Gen 3 specifically, and the installed `aws-amplify` skill itself covers both Gen 2 and Gen 3 flows. Gen 2 satisfies HC02/HC04 without needing the SCP lifted.

## What's done already

- AWS Agent Toolkit's `aws-amplify` skill is genuinely installed (`~/.claude/skills/aws-amplify`) and confirmed discoverable in a live Claude Code session.
- A personal AWS account/IAM user is set up (`suman_aws_amplify`, account `826997324032`, CLI profile `pg-personal`), authenticated with access-key credentials (no console password exists for this IAM user — it was created with programmatic access only).

## If the Gen 3 restriction ever needs lifting later

Open an AWS Support case from account `826997324032` (Support is not blocked by this SCP) describing the `amplifygen3:*` deny and asking for an exception or for the org's management account to detach/edit SCP `p-iflb73g0`. Do not chase root access to `247577700834` further without new information about who controls it.
