#!/usr/bin/env bash
# Reproduces, in a fresh AWS account, the AWS-side setup this project currently depends on
# for its Amplify Gen 3 preview deployment. AWS-native tooling only (CLI + the Amplify Gen 3
# CLI's own amplify.jsonc) — no Terraform. Every step is idempotent: safe to re-run.
#
# Covers what was created by hand in this account (826997324032, us-east-2) when this
# deployment was first set up, so the same sequence works unchanged in a different account:
#   1. an IAM user the Amplify Gen 3 CLI authenticates as
#   2. the full-stack build (static Studio UI + the real apps/api server)
#   3. the Amplify Gen 3 app and its managed Postgres backend, from the committed amplify.jsonc
#   4. access-control gating on the preview environment, so it stays private until submission
#   5. the two environment variables the deployed server needs to use its real database and
#      origin instead of silently falling back to an embedded, ephemeral one
#
# Run from the repository root. Requires an AWS CLI session with IAM + Amplify Gen 3
# permissions already signed in (aws login / aws sso login) under the target account.
set -euo pipefail

APP_NAME="physicalguard-preview"
IAM_USER="suman_aws_amplify"
STAGE_DIR="dist/amplify-app"

echo "== 1. IAM user for the Amplify Gen 3 CLI =="
if aws iam get-user --user-name "$IAM_USER" >/dev/null 2>&1; then
  echo "IAM user $IAM_USER already exists, skipping create."
else
  aws iam create-user --user-name "$IAM_USER"
fi
# AdministratorAccess-Amplify is the least-privilege policy Amplify Gen 3 itself documents.
# This account's user also carries full AdministratorAccess from earlier manual setup; that is
# broader than this deployment needs and is a residual item to tighten, not something to widen
# further here — a fresh account only needs the Amplify-scoped policy below.
aws iam attach-user-policy --user-name "$IAM_USER" \
  --policy-arn arn:aws:iam::aws:policy/AdministratorAccess-Amplify
echo "Create an access key for $IAM_USER yourself (aws iam create-access-key) and configure"
echo "it as a named profile — this script never prints or stores key material."

echo "== 2. Full-stack build (static Studio UI + real apps/api server) =="
cd "$(dirname "$0")/../.."
npm run stage:app
cd "$STAGE_DIR"
npx @aws-amplifygen3/adapter-nodejs build --entrypoint server.mjs --route /api --static-dir public
cp -r sql .amplify/compute/sql

echo "== 3. Amplify Gen 3 app + managed Postgres backend, from the committed amplify.jsonc =="
if aws amplifygen3 app get --app "$APP_NAME" >/dev/null 2>&1; then
  echo "App $APP_NAME already exists, skipping create. 'deploy' below adds the backend if it has none."
else
  echo "No existing app; 'deploy' below creates both the app and its backend from amplify.jsonc."
fi

echo "== 4. Gate the preview environment until submission, then deploy =="
aws amplifygen3 access-control edit --env preview --type team --rule any-authenticated-user
aws amplifygen3 access-control enable --env preview
aws amplifygen3 access-control list
aws amplifygen3 deploy --prebuilt .amplify

echo "== 5. Wire the deployed server to its real database and public origin =="
VISIT_URL=$(aws amplifygen3 app get --app "$APP_NAME" --output json | python3 -c "import json,sys;print([e['url'] for e in json.load(sys.stdin)['Environments'] if e['name']=='preview'][0])" 2>/dev/null || echo "<read the Visit: URL from the deploy output above>")
aws amplifygen3 var set PG_STORE amplify -e preview
aws amplifygen3 var set PUBLIC_ORIGIN "$VISIT_URL" -e preview
echo "Variables take effect on the next deploy; redeploy once more:"
aws amplifygen3 deploy --prebuilt .amplify

echo
echo "Done. To redeploy after a code change, repeat step 2 then: aws amplifygen3 deploy --prebuilt .amplify"
echo "Open it for submission with: aws amplifygen3 access-control disable --env preview"
