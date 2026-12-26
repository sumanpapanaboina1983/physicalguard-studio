import { mkdir, readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import pg from "pg";
import { Problem, MAX_RECORDS, type Store, type Receipt, type Workspace } from "@physicalguard/contracts";
type Q = (sql: string, args?: unknown[]) => Promise<Record<string, unknown>[]>;
type Tx = <T>(work: (q: Q) => Promise<T>) => Promise<T>;
// Immutable local seed. Never sourced from a cloud connection; identical for every namespace.
const SEED_MACHINES = ["M-001", "M-002"] as const;
const SEED_EVIDENCE = ["EV-101", "EV-102", "EV-103", "EV-104", "EV-105"] as const;
const MIGRATIONS: ReadonlyArray<readonly [number, string]> = [
  [1, "001_receipts.sql"],
  [2, "002_workspace.sql"],
];
function implementation(tx: Tx, close: () => Promise<void>): Store {
  async function check(q: Q, key: string, at: number) {
    const rows = await q(
      "select sid from pgstudio_sessions where sid=$1 and expires_ms>$2 for update",
      [key, at],
    );
    if (!rows.length) throw new Problem(401, "SESSION_REQUIRED");
  }
  async function seedAt(q: Q, sid: string, generation: number) {
    for (const id of SEED_MACHINES)
      await q("insert into pgstudio_seed_machines(sid,generation,machine_id) values($1,$2,$3)", [
        sid,
        generation,
        id,
      ]);
    for (const id of SEED_EVIDENCE)
      await q("insert into pgstudio_seed_evidence(sid,generation,evidence_id) values($1,$2,$3)", [
        sid,
        generation,
        id,
      ]);
  }
  async function readWorkspace(q: Q, sid: string, generation: number): Promise<Workspace> {
    const machineIds = (
      await q(
        "select machine_id from pgstudio_seed_machines where sid=$1 and generation=$2 order by machine_id",
        [sid, generation],
      )
    ).map((r) => r.machine_id as string);
    const evidenceIds = (
      await q(
        "select evidence_id from pgstudio_seed_evidence where sid=$1 and generation=$2 order by evidence_id",
        [sid, generation],
      )
    ).map((r) => r.evidence_id as string);
    return { generation, machineIds, evidenceIds };
  }
  return {
    async migrate() {
      await tx(async (q) => {
        await q("select pg_advisory_xact_lock(712045)");
        await q(
          "create table if not exists pgstudio_migrations (version int primary key, applied timestamptz default now())",
        );
        for (const [version, file] of MIGRATIONS) {
          if ((await q("select version from pgstudio_migrations where version=$1", [version])).length)
            continue;
          const ddl = await readFile(new URL(`../sql/${file}`, import.meta.url), "utf8");
          for (const s of ddl.split(";")) if (s.trim()) await q(s);
          await q("insert into pgstudio_migrations(version) values ($1)", [version]);
        }
      });
    },
    create: ({ key, expiresMs }) =>
      tx(async (q) => {
        await q("delete from pgstudio_sessions where expires_ms <= $1", [Date.now()]);
        await q("insert into pgstudio_sessions(sid,expires_ms) values($1,$2)", [key, expiresMs]);
        await q("insert into pgstudio_workspace(sid,generation) values($1,1)", [key]);
        await seedAt(q, key, 1);
      }),
    workspace: (sid, at) =>
      tx(async (q) => {
        await check(q, sid, at);
        const rows = await q("select generation from pgstudio_workspace where sid=$1", [sid]);
        const generation = Number(rows[0]?.generation ?? 1);
        return readWorkspace(q, sid, generation);
      }),
    resetWorkspace: (sid, at, requestGeneration) =>
      tx(async (q) => {
        await check(q, sid, at);
        const rows = await q(
          "select generation from pgstudio_workspace where sid=$1 for update",
          [sid],
        );
        const generation = Number(rows[0]?.generation ?? 1);
        if (requestGeneration !== generation) {
          // Stale request: this namespace, and only this namespace, is left untouched.
          return { result: "stale" as const, ...(await readWorkspace(q, sid, generation)) };
        }
        const nextGeneration = generation + 1;
        await q("update pgstudio_workspace set generation=$2 where sid=$1", [sid, nextGeneration]);
        await seedAt(q, sid, nextGeneration);
        return { result: "seeded" as const, ...(await readWorkspace(q, sid, nextGeneration)) };
      }),
    record: (sid, at, key, value) =>
      tx(async (q) => {
        await check(q, sid, at);
        const rows = await q("select payload from pgstudio_receipts where sid=$1 and idem=$2", [
          sid,
          key,
        ]);
        if (rows[0]) {
          const receipt = rows[0].payload as Receipt;
          if (receipt.digest !== value.digest) throw new Problem(409, "KEY_REUSED");
          return { receipt, replayed: true };
        }
        const counts = await q("select count(*) as total from pgstudio_receipts where sid=$1", [sid]);
        if (Number(counts[0]?.total) >= MAX_RECORDS) throw new Problem(429, "SESSION_FULL");
        await q("insert into pgstudio_receipts(sid,idem,payload) values($1,$2,$3::jsonb)", [
          sid,
          key,
          JSON.stringify(value),
        ]);
        return { receipt: value, replayed: false };
      }),
    list: (sid, at) =>
      tx(async (q) => {
        await check(q, sid, at);
        return (
          await q(
            "select payload from pgstudio_receipts where sid=$1 order by payload->>'createdAt' desc, idem",
            [sid],
          )
        ).map((r) => r.payload as Receipt);
      }),
    get: (sid, at, id) =>
      tx(async (q) => {
        await check(q, sid, at);
        // Scoped by sid in the query itself: a foreign id and a missing id are
        // indistinguishable here, by construction, never by a later ownership check.
        const rows = await q("select payload from pgstudio_receipts where sid=$1 and payload->>'id'=$2", [
          sid,
          id,
        ]);
        return (rows[0]?.payload as Receipt | undefined) ?? null;
      }),
    remove: (sid, at) =>
      tx(async (q) => {
        await check(q, sid, at);
        await q("delete from pgstudio_sessions where sid=$1", [sid]);
      }),
    close,
  };
}
function poolStore(pool: pg.Pool): Store {
  return implementation(
    async (work) => {
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        const out = await work(async (s, a = []) => (await client.query(s, a)).rows);
        await client.query("COMMIT");
        return out;
      } catch (e) {
        await client.query("ROLLBACK");
        throw e;
      } finally {
        client.release();
      }
    },
    () => pool.end(),
  );
}
export async function openStore(
  mode = process.env.PG_STORE ?? "embedded",
  data = process.env.PG_DATA ?? ".local/pg",
): Promise<Store> {
  if (mode === "postgres") {
    if (!process.env.DATABASE_URL) throw Error("DATABASE_URL required");
    return poolStore(
      new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 5, connectionTimeoutMillis: 5000 }),
    );
  }
  if (mode === "amplify") {
    // Deployed behind Amplify Gen 3: amplify_admin on the branch's managed Postgres, reached
    // through its relay. db-js reads AMPLIFY_BACKEND_BRANCH_ARN and the AMPLIFY_DATABASE_*
    // variables the deployment sets; there is no static connection string because the password
    // is a Sign-In token. This bypasses Amplify's own RLS/Data API entirely — our own schema
    // and session scoping are unrelated to it and own authorization themselves.
    const { createDatabaseConnector } = await import("@aws-amplifygen3/db-js");
    const config = await createDatabaseConnector().pgConfig();
    return poolStore(new pg.Pool({ ...config, max: 5, connectionTimeoutMillis: 5000 }));
  }
  if (!["embedded", "memory"].includes(mode)) throw Error("Unknown PG_STORE");
  if (mode === "embedded") await mkdir(data, { recursive: true });
  const db = new PGlite(mode === "memory" ? "memory://" : data);
  await db.waitReady;
  return implementation(
    (work) =>
      db.transaction((t) =>
        work(async (s, a = []) => (await t.query<Record<string, unknown>>(s, a)).rows),
      ),
    () => db.close(),
  );
}
