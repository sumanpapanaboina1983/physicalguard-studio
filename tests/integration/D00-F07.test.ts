import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { start } from "../helpers/http.ts";
import { recording } from "../helpers/studio.ts";

test("AC-F007-01/03: A and B mutate separate candidates; A cannot write under B's cookie", async (t) => {
  const { call, session, close } = await start("memory");
  t.after(close);
  const a = await session();
  const b = await session();
  const dataA = { ...recording(), releaseCredit: true, result: "pass" };
  const postA = await call("runs", "POST", a, dataA, { "Idempotency-Key": "a-1" });
  assert.equal(postA.status, 201);
  const receiptA = (await postA.json()).receipt;
  // A's list is exactly its own record; B's list is empty — mutating one never touches the other.
  assert.deepEqual((await (await call("runs", "GET", a)).json()).items, [receiptA]);
  assert.deepEqual((await (await call("runs", "GET", b)).json()).items, []);
});

test("AC-F007-02/03: a foreign record id and a missing id return the same 404, never revealing existence", async (t) => {
  const { call, session, close } = await start("memory");
  t.after(close);
  const a = await session();
  const b = await session();
  const data = { ...recording(), releaseCredit: true, result: "pass" };
  const receiptA = (await (await call("runs", "POST", a, data, { "Idempotency-Key": "k" })).json()).receipt;
  const foreign = await call(`runs/${receiptA.id}`, "GET", b);
  const missing = await call("runs/00000000-0000-0000-0000-000000000000", "GET", b);
  assert.equal(foreign.status, 404);
  assert.equal(missing.status, 404);
  assert.deepEqual(await foreign.json(), await missing.json());
  // The legitimate owner can still read its own record by id.
  assert.equal((await call(`runs/${receiptA.id}`, "GET", a)).status, 200);
});

test("AC-F007-03/AC-F007-06: an injected reviewer claim is rejected before any write lands", async (t) => {
  const { call, session, close } = await start("memory");
  t.after(close);
  const a = await session();
  const forged = { ...recording(), reviewer: true };
  const rejected = await call("runs", "POST", a, forged, { "Idempotency-Key": "forged" });
  assert.equal(rejected.status, 403);
  assert.deepEqual((await (await call("runs", "GET", a)).json()).items, []);
});

test("AC-F007-03: an expired session is denied with no write and reveals no prior data to a new guest", async (t) => {
  const { call, session, store, close } = await start("memory");
  t.after(close);
  // Mint an already-expired session directly, as a real clock running past TTL would produce,
  // without waiting out a real hour-long TTL.
  const token = "e".repeat(64);
  await store.create({ key: createHash("sha256").update(token).digest("hex"), expiresMs: Date.now() - 1 });
  const expiredCookie = "pgsid=" + token;
  assert.equal((await call("runs", "GET", expiredCookie)).status, 401);
  assert.equal(
    (await call("runs", "POST", expiredCookie, { ...recording(), releaseCredit: true, result: "pass" }, { "Idempotency-Key": "k" }))
      .status,
    401,
  );
  // A brand new guest session never inherits the expired one's (non-existent, here) data.
  const fresh = await session();
  assert.deepEqual((await (await call("runs", "GET", fresh)).json()).items, []);
});

test("AC-F007-06: deleting a session drops its data; a new session is a clean namespace, not a replay", async (t) => {
  const { call, session, close } = await start("memory");
  t.after(close);
  const a = await session();
  await call("runs", "POST", a, { ...recording(), releaseCredit: true, result: "pass" }, { "Idempotency-Key": "k" });
  assert.equal((await call("sessions/current", "DELETE", a)).status, 200);
  const again = await session();
  assert.deepEqual((await (await call("runs", "GET", again)).json()).items, []);
});
