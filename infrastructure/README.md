# Development and cloud

Default startup creates .local/pg automatically. Stop the process before copying or moving this single-owner development directory. Reuse `npm run db:migrate` after dependency setup to verify an embedded migration manually. For disposable runs use `npm run dev:memory`.

## PostgreSQL 17 server option

Use a disposable database for integration checks. The Compose service binds loopback only. In a POSIX shell at the repository root run the following.

~~~sh
export PG_LOCAL_PASSWORD="$(openssl rand -hex 20)"
docker compose -f infrastructure/local/compose.yaml up -d --wait
export DATABASE_URL="postgresql://physicalguard:$PG_LOCAL_PASSWORD@127.0.0.1:5434/physicalguard"
export PG_STORE=postgres
npm run db:migrate
PG_TEST_POSTGRES=1 npm run test:integration
npm run dev
~~~

Keep the same development password for a retained volume. Stop using `docker compose -f infrastructure/local/compose.yaml down`. The named volume persists. For another server supply an appropriately protected DATABASE_URL and require verified transport. Never use the integration command against production. If PG_TEST_POSTGRES is absent the HTTP integration test selects the in-memory adapter. The disk restart test always uses a temporary directory.

## Delivery

See the [AWS runbook](aws/README.md). register.mjs validates the format of the submission register. GitHub Actions runs tests only. There is no automatic publication, AWS provisioning or billing.
