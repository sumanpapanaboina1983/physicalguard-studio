# Hackathon compliance — v1.3

Source: [AWS competition page and rules](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas?tab=rules), checked December 13, 2026. Recheck full legal terms and submission form before publishing; eligibility, IP clearance and actual implementation remain unverified. Deadline January 15, 2027 11:59 PM Pacific (January 16 1:59 AM Central). Internal target January 14. Keep public application reachable throughout judging and finalist revisions.

All gates below are planned, not passed. Compliance is separate from scoring. Owner roles are proposed, not assigned people.

| ID | Requirement | Owner | Evidence / pass condition |
|---|---|---|---|
| HC01 | Eligibility and registration | Submitter | Review full terms, register, record eligibility and IP clearance privately |
| HC02 | AWS Agent Toolkit and Amplify skill installation | Developer | Sanitized install output, toolkit/skill versions and actual Claude Code discovery |
| HC03 | Use official skill to build app | Developer | Dated session excerpts linked to real Amplify code changes and commits; installation alone insufficient |
| HC04 | Amplify free-tier build and hosting | Platform | Deployment config, quota review, actual charges/usage and public URL; verify applicable free-tier eligibility |
| HC05 | Public working app | QA | Independent signed-out browser completes guided journey; monitor availability during judging |
| HC06 | GitHub repo and README | Developer | Publicly accessible code and clean-clone reproduction; license and notices reviewed |
| HC07 | Video shorter than 3 minutes | Submitter | Actual video duration and playable link; demonstrate real app |
| HC08 | Article at least 500 words | Submitter | Word count, build overview, problem, aha moment, helpful resource/tip, learning and improvements, running costs |
| HC09 | One category tag | Submitter | #commercial-potential on Builder Center project |
| HC10 | Original unpublished app | Submitter | Provenance, third-party attribution and original-work declaration consistent with rules |
| HC11 | Final submission verification | Submitter | All mandatory fields, links and rules checked; submission receipt saved |

## W-00 — prerequisites before feature development

1. Confirm eligible AWS account, region, credentials, spending controls and competition registration. Do not commit secrets.
2. Install AWS Agent Toolkit using current official instructions; install official aws-amplify skill through it. Confirm exact CLI syntax with installed help and AWS docs, not guessed commands.
3. Confirm Claude Code discovers and invokes the skill. Use it for scaffold/deployment decisions and retain sanitized evidence showing actual usage.
4. Scaffold Next.js/TypeScript and Amplify deployment using the skill; verify hosting, persistence/auth/data API and trusted execution in W0. Do not assume APIs from earlier Amplify generations.
5. Publish minimal shell, record URL, quota and cost baseline, and smoke-test from a fresh browser. If blocked, stop feature expansion and resolve hosting/tooling feasibility.
6. Create the evidence register and CI checks; proceed to existing W0 only after HC02/03 initial proof and public shell are present. HC03 remains ongoing.

Evidence paths (in implementation repo): `docs/hackathon/evidence/toolkit/`, `skill/`, `deployment/`, `qa/`, `benchmarks/`, `cost/`, `submission/`. Each record: ID, date, commit, environment, artifact path, owner, status, reviewer. Redact account identifiers, tokens, credentials and personal data. Never fabricate logs. Budget alerts are not hard spending caps; bound workloads and optional AI calls.
