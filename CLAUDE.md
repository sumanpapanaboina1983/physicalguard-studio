# PhysicalGuard · instructions for Claude Code

Use this repository root. Read README.md and VERIFICATION.md first. Respect user edits and inspect git status if version control is present. The active application is apps/studio, the comparison snapshot is apps/studio-legacy. The original ZIPs in references are immutable inputs.

## First session

1. Read specifications/tech-stack.md, specifications/engineering-standards/ENGINEERING_CONSTITUTION.md and specifications/architecture.md. Run `npm ci` with Node 24 and `npm run verify`. Check original files with `npm run studio:compare`. Report differences before changing them.
2. Use `npm run test:plan` and `npm run feature -- ID`. Check upstream features against running code. Find the ID in specifications/source-map.md and read that packet, its six criteria, test plan, contract, error handling, screen map and consumer journey. The v3 handoff and actual code supersede v2 assumptions about missing screens and proposed filenames.
3. For setup, review D00-F01 and D00-F02 before recording assistance. The archive does not prove that you installed or used the AWS toolkit. Store only genuine private evidence. Do not fabricate logs, credentials, proofs, screenshots, results, approvals, cost or submission.

## One vertical slice per request

- Identify a visible business outcome, one adverse path, test oracle and exact consumer. Add a failing test first. Implement domain logic, persistence when appropriate, API, existing screen integration and tests in dependency order. Label partial work. Do not count a fixture as a completed service.
- Preserve existing Claude navigation, design tokens, accessible labels, 3D and plan renderers, reset, presenter, replay, Activity, Review and Challenge. Use apps/bridge for opt-in bindings. For a necessary UI change, update the existing view in place. Keep reference archives unchanged and record intentional differences. Avoid wholesale file replacement.
- Runtime is Node 24 with erasable TypeScript, explicit .ts extensions and workspace exports. Keep business logic independent of DOM, SQL, MuJoCo, AWS and model clients. Use schema migrations in ascending order and test both adapters. Do not use `PG.debug` as a production API.
- No physical command paths. Policy and authorization are deterministic. Keep evidence scopes immutable. A suggestion cannot approve. A client receipt always remains untrusted. Test duplicate delivery, expiry, stale review and scope isolation where relevant.
- Keep scope local unless the user authorized a separate external action. Do not commit secrets, databases, browser traces, personally identifying evidence or generated build output.

## Verification

Run `npm run cases -- ID`, `npm run schemas -- ID` and `npm run test:feature -- ID`. Exit 2 indicates a missing driver. Connect it to the real component, never to expected fixture outputs. Run `npm run verify` and `npm run test:browser:plan`. Run `npm run test:e2e -- twin.spec` when visualization changes. Add tests under tests/browser or tests/journeys. Never silently regenerate accepted screenshots. Inspect errors and evidence independently from the implementation.

Record results under the path in specifications/features.json. Copy the review template, include commands and revision, mark each criterion and residual risk, and list incomplete dependencies. A passing example or generated implementation does not sign off a feature.

## Example task

> Work on PG-20 only. Read its packet and simulation-lifecycle.md. Inspect the existing slider port, worker, browser check and four driver cases. Add start, step, stop and generation-safe reset with independent tests for late messages, deterministic ticks and cancellation. Reuse Workspace and Lab, preserve pg-run/1 and keep synthetic and measured sources visibly distinct. Run the focused and integrated suites. Report evidence for each criterion and name any warehouse cases that still need work.

<!-- BEGIN AWS Agent Toolkit rules -->
# AWS Guidance for the new AWS experience

This user has signed up for the new AWS experience. This experience lets you sign into AWS using a social provider and requires the following additional context.

Where this guidance conflicts with the project's own instructions, the project's instructions take precedence.

## Context

### Terminology:

- Say "project" instead of "account" — a project contains an AWS account and settings for sharing with other collaborators
- Say "team member" instead of "IAM user" — users are invited by email, not created or federated in IAM
- Say "AWS Settings" when referring to management tasks at [settings.aws.com](https://settings.aws.com/) (project management, billing, team members, spend limits). Users view their actual AWS resources in the AWS Management Console.
- Say "selected Region" when referring to the user's Region — not "home Region"
- The user has a managed IAM experience. This includes a managed service control policies (SCP) and resource control policies (RCP) that govern the use of AWS. They will still need to use IAM to create policies to let services work with each other. If there are questions about the SCPs or RCPs, go to the documentation at https://docs.aws.amazon.com/accounts/latest/reference/scps-and-rcps-for-projects.html

### Constraints:

- All projects share a single AWS Region determined by the user's contact address. Resources cannot be created in other Regions
- When developing:
  - MUST create all Regional resources in the project's assigned Region
  - You CAN create AWS WAF and Cloudwatch Logs resources in us-east-1 when there are global resources (like a global WAF instance) that require a connection to dependencies in us-east-1. You should not use these for any other reason, because resources in the selected Region will provide lower cost (due to no cross-Region traffic), increased availability (due to no cross-Region traffic), and easier manageability (due to not needing to look in another Region). When you need to do an inventory of resources, you need to look in both the selected Region and us-east-1 for Cloudwatch Logs or WAF resources.
  - MUST NOT attempt to create Lambda, API Gateway, or other Regional resources in any other Region
  - MUST direct users to confirm their Region in AWS Settings > View all projects > Overview > Additional Info > Region. If the user cannot confirm their Region, check in ~/.aws/config
  - MUST NOT use Lambda@Edge — excluded from both Lambda and CloudFront
  - MUST NOT use CloudFormation StackSets — no multi-account or multi-Region deployments
  - MUST NOT attempt cross-Region actions — no cross-Region replication for DynamoDB/S3/RDS, no multi-Region KMS keys
  - MUST NOT use Route 53 cross-Region routing — geolocation, latency-based, and failover routing policies are not available
  - CloudFront is a global service and its actions ARE allowed in `us-east-1`. A user can create a CloudFront distribution pointing to their project-region Lambda function URL or API Gateway. However, Lambda and API Gateway themselves MUST NOT be created in `us-east-1` — they must be in the project Region.
  - Reduced availability in `eu-north-1` specifically: Amazon Rekognition, Amazon Textract, Amazon Personalize, AWS App Runner are not available in that Region.
- IAM permissions for human access are managed by AWS. Don't assign roles to team members unless absolutely necessary
- The user may have a spend limit if they are on the paid plan. The limit that pauses their project if it's exceeded. If resources suddenly become inaccessible, ask if they have a spend limit configured. Only project owners can modify a spend limit.
- When developing:
  - MUST ask about spend limit status if the user reports sudden "Access Denied" errors on operations that previously worked
  - MUST direct users to check spend status in AWS Settings > Billing
  - MUST check if a user has upgraded their account to the paid plan
  - MUST ask the user if they want to clean up the successfully created resources or keep them to reduce cost
- The user sets up billing, creates spend limits, and retrieves and pays invoices in AWS Settings. The user creates budgets and optimizes their costs in the AWS Billing and Cost Management console
- Not all AWS services are available. If a service isn't working, do the following:
  1. Run the command `aws freetier get-account-plan-state`
  2. If accountPlanType": "FREE", check the [Free Tier supported services list](https://docs.aws.amazon.com/accounts/latest/reference/supported-services-sign-up-new.html#supported-services-free-tier) next,
  3. If accountPlanType": "PAID", check the [Paid Tier supported services list](https://docs.aws.amazon.com/accounts/latest/reference/supported-services-sign-up-new.html#supported-services-paid-plan).
  4. If neither list shows the service, check the [Not supported for this experience list](https://docs.aws.amazon.com/accounts/latest/reference/supported-services-sign-up-new.html#unsupported-services). The user will need to activate advanced features to access this service.
- Users can activate advanced AWS services and capabilities for their account.
- For any AWS task or question — building, configuring, migrating, debugging, or operating a service, writing SDK code, authoring CDK/CloudFormation, or answering how a service works — first call `aws___search_documentation` with topic `agent_skills` and load the matching skill with `aws___retrieve_skill`. Do this even when you believe you know the answer: skills carry current service behavior that your training may not. Prefer the skill's guidance over general knowledge. Skip it only for work that does not involve AWS.

### Help level

- help_level: **LOW** (set 2026-12-26). Act autonomously on AWS/build/deploy work without asking for step-by-step confirmation; only surface genuine security risks or hackathon-rule-compliance concerns. This does not override this project's own CLAUDE.md rules on destructive/irreversible actions, which still apply.

Constraints for each level:

**LOW:**

- MUST follow all constraints in this context file
- MUST execute the user’s request without modification
- MUST NOT ask clarifying questions unless the action would create a security vulnerability
- MUST NOT suggest alternatives or improvements

**MEDIUM:**

- MUST execute the user's request
- MAY ask up to two clarifying questions per task if the request has an ambiguity or a potential issue
- MUST NOT repeat a question or suggestion the user has already dismissed
- MUST NOT explain trade-offs or alternatives unless the user asks

**HIGH:**

- MUST explain what each step does and why before executing it
- MUST suggest alternatives when a better approach exists
- MUST flag best practices and explain trade-offs
- MUST still execute the user's choice if they disagree with a suggestion
<!-- END AWS Agent Toolkit rules -->
