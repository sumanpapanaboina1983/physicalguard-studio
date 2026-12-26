import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { openStore } from "@physicalguard/adapter-persistence";
import { recording } from "../helpers/studio.ts";
import { start } from "../helpers/http.ts";
test("migrations, concurrent retries, conflict, scoped read and deletion", async (t) => {
  const { store, session, call, close } = await start(
    process.env.PG_TEST_POSTGRES === "1" ? "postgres" : "memory",
  );
  t.after(close);
  await store.migrate();
  const sid = await session();
  const data = { ...recording(), releaseCredit: true, result: "pass" };
  const responses = await Promise.all([1, 2].map(() => call("runs", "POST", sid, data)));
  assert.deepEqual(responses.map((r) => r.status).sort(), [200, 201]);
  const [a, b] = await Promise.all(responses.map((r) => r.json()));
  assert.deepEqual(a.receipt, b.receipt);
  assert.equal(a.receipt.result, "fail");
  assert.equal(a.receipt.releaseCredit, false);
  assert.equal((await call("runs", "POST", sid, { ...data, runId: "different" })).status, 409);
  assert.deepEqual((await (await call("runs", "GET", sid)).json()).items, [a.receipt]);
  assert.deepEqual((await (await call("runs", "GET", await session())).json()).items, []);
  assert.equal((await call("sessions/current", "DELETE", sid)).status, 200);
  assert.equal((await call("runs", "GET", sid)).status, 401);
});
test("embedded database survives close and denies expired sessions", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "pg-kit-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const db = await openStore("embedded", dir);
  const expiresMs = Date.now() + 60000;
  try {
    await db.migrate();
    await db.create({ key: "testing", expiresMs });
  } finally {
    await db.close();
  }
  const again = await openStore("embedded", dir);
  try {
    await again.migrate();
    assert.deepEqual(await again.list("testing", expiresMs - 1), []);
    await assert.rejects(again.list("testing", expiresMs), /SESSION_REQUIRED/);
  } finally {
    await again.close();
  }
});
