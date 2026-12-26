import { test } from "node:test";
import assert from "node:assert/strict";
import { start } from "../helpers/http.ts";
test("no anonymous reads, cross-site mutations, invalid payloads or source disclosure", async (t) => {
  const { url, call, session, close } = await start();
  t.after(close);
  assert.equal((await call("runs")).status, 401);
  assert.equal(
    (await call("sessions", "POST", "", undefined, { Origin: "https://outside.invalid" })).status,
    403,
  );
  assert.equal((await fetch(`${url}/api/v1/sessions`, { method: "POST" })).status, 403);
  const sid = await session();
  assert.equal((await call("runs", "POST", sid, {})).status, 422);
  assert.equal((await call("runs", "POST", sid, "x".repeat(1024 * 1024))).status, 413);
  assert.equal((await call("runs", "POST", sid, {}, { "Content-Type": "text/plain" })).status, 415);
  for (const p of ["/.env", "/apps/studio/index.html", "/tests/acceptance.py", "/package.json"])
    assert.equal((await fetch(url + p)).status, 404);
});
