import { test } from "node:test";
import assert from "node:assert/strict";
import { start } from "../helpers/http.ts";

test("AC-F004-01: two isolated namespaces start with two seed machines and five seed evidence items each", async (t) => {
  const { session, call, close } = await start("memory");
  t.after(close);
  const a = await session();
  const b = await session();
  const wa = await (await call("workspace", "GET", a)).json();
  const wb = await (await call("workspace", "GET", b)).json();
  assert.deepEqual(wa, { generation: 1, machineIds: ["M-001", "M-002"], evidenceIds: ["EV-101", "EV-102", "EV-103", "EV-104", "EV-105"] });
  assert.deepEqual(wb, wa);
});

test("AC-F004-03/AC-F004-04: reset rotates generation and a stale write is rejected without changing the other namespace", async (t) => {
  const { session, call, close } = await start("memory");
  t.after(close);
  const a = await session();
  const b = await session();
  const resetA = await call("workspace/reset", "POST", a, { requestGeneration: 1 });
  assert.equal(resetA.status, 200);
  const seededA = await resetA.json();
  assert.deepEqual(seededA, {
    result: "seeded",
    generation: 2,
    machineIds: ["M-001", "M-002"],
    evidenceIds: ["EV-101", "EV-102", "EV-103", "EV-104", "EV-105"],
  });
  // The delayed v1 write against A now targets a generation that has moved on: rejected, not applied.
  const staleA = await call("workspace/reset", "POST", a, { requestGeneration: 1 });
  assert.equal(staleA.status, 409);
  assert.equal((await staleA.json()).result, "stale");
  // B, a concurrent and completely separate namespace, never changes.
  const wb = await (await call("workspace", "GET", b)).json();
  assert.deepEqual(wb, { generation: 1, machineIds: ["M-001", "M-002"], evidenceIds: ["EV-101", "EV-102", "EV-103", "EV-104", "EV-105"] });
});

test("AC-F004-02/AC-F004-06: a reset against the wrong generation never deletes or mutates the namespace it targets", async (t) => {
  const { session, call, close } = await start("memory");
  t.after(close);
  const a = await session();
  await call("workspace/reset", "POST", a, { requestGeneration: 1 }); // now generation 2
  const before = await (await call("workspace", "GET", a)).json();
  const rejected = await call("workspace/reset", "POST", a, { requestGeneration: 99 });
  assert.equal(rejected.status, 409);
  const after = await (await call("workspace", "GET", a)).json();
  assert.deepEqual(before, after);
});

test("workspace requires an active session like every other scoped route", async (t) => {
  const { call, close } = await start("memory");
  t.after(close);
  assert.equal((await call("workspace", "GET")).status, 401);
  assert.equal((await call("workspace/reset", "POST", "", { requestGeneration: 1 })).status, 401);
});

test("resetWorkspace rejects a malformed requestGeneration before touching the store", async (t) => {
  const { session, call, close } = await start("memory");
  t.after(close);
  const a = await session();
  assert.equal((await call("workspace/reset", "POST", a, { requestGeneration: "1" })).status, 400);
  assert.equal((await call("workspace/reset", "POST", a, {})).status, 400);
});
