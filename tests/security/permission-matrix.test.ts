import { test } from "node:test";
import assert from "node:assert/strict";
import { recording } from "../helpers/studio.ts";
import { start } from "../helpers/http.ts";

// Exercises the real server's review, list, read and reset endpoints as a
// permission matrix over two unrelated guests and a forged-reviewer claim,
// so each row below maps onto an acceptance row of this feature's own
// decision table (validSession, owner, reviewer, fresh).
test("guest A, guest B and a forged reviewer claim each get the exact boundary the server owes them", async (t) => {
  const { call, session, close } = await start();
  t.after(close);

  // PG-17.2-C02: no session at all never reaches an owned record.
  assert.equal((await call("runs")).status, 401);

  const guestA = await session();
  const guestB = await session();

  // A real approval-eligible record, committed by guest A.
  const data = { ...recording(), releaseCredit: true, result: "pass" };
  const created = await call("runs", "POST", guestA, data);
  assert.equal(created.status, 201); // PG-17.2-C01: a valid, owned, fresh commit succeeds.
  const { receipt } = await created.json();

  // PG-17.2-C03: guest B, a fully valid session, gets 404 for guest A's
  // record - the identical response a nonexistent id would get, so a
  // cross-scope reference never discloses that the record exists at all.
  const crossScopeRead = await call(`runs/${receipt.id}`, "GET", guestB);
  assert.equal(crossScopeRead.status, 404);
  const unknownIdRead = await call(`runs/${randomId()}`, "GET", guestB);
  assert.equal(unknownIdRead.status, 404);
  assert.deepEqual(await crossScopeRead.json(), await unknownIdRead.json());

  // Guest B's own list is empty: scoped reads never leak guest A's records.
  assert.deepEqual((await (await call("runs", "GET", guestB)).json()).items, []);
  // Guest A reads only its own record back.
  assert.deepEqual((await (await call("runs", "GET", guestA)).json()).items, [receipt]);

  // PG-17.2-C04: a client cannot claim reviewer authority over its own
  // request - the server never trusts a self-asserted role field, matching
  // BR-F077-01's "replayed approval cannot create decision": a forged claim
  // commits nothing.
  const forgedReviewerClaim = await call("runs", "POST", guestA, { ...data, reviewer: "anyone" });
  assert.equal(forgedReviewerClaim.status, 403);

  // PG-17.2-C05: a replay with a changed payload under the same idempotency
  // key is a conflict, not a second decision - the one real record stands.
  const staleReplay = await call("runs", "POST", guestA, { ...data, runId: "a-different-run" });
  assert.equal(staleReplay.status, 409);
  assert.deepEqual((await (await call("runs", "GET", guestA)).json()).items, [receipt]);

  // An expired/cleared session is then handled identically to having none:
  // guest A loses access to its own remaining record the moment its session
  // ends, and a workspace reset with no valid generation is rejected too.
  assert.equal((await call("sessions/current", "DELETE", guestA)).status, 200);
  assert.equal((await call("runs", "GET", guestA)).status, 401);
  assert.equal((await call("workspace/reset", "POST", guestB, { requestGeneration: 0 })).status, 400);

  // Guest B's own scope is wholly unaffected by anything that happened to
  // guest A's session or record.
  assert.deepEqual((await (await call("runs", "GET", guestB)).json()).items, []);
});

function randomId() {
  return "00000000-0000-4000-8000-000000000000";
}
