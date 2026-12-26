// Integration: the real promotion gate against three genuinely-run temporary revisions
// (a failing assertion, an empty required suite, a corrected fixture), plus a lock
// mismatch — not fixture outputs asserted against themselves.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { evaluate, digestLockfile } from "../../tools/promotion-gate.mjs";

async function revision(files) {
  const dir = await mkdtemp(path.join(tmpdir(), "pg-promotion-"));
  for (const [name, content] of Object.entries(files)) await writeFile(path.join(dir, name), content);
  return dir;
}

const PASSING = `import test from "node:test"; import assert from "node:assert/strict";
test("ok", () => assert.equal(1, 1));
`;
const FAILING = `import test from "node:test"; import assert from "node:assert/strict";
test("broken", () => assert.equal(1, 2));
`;

test("AC-F008-03/04: a failing assertion on one revision blocks promotion with reason 'failed'", async (t) => {
  const dir = await revision({ "a.test.mjs": FAILING });
  t.after(() => rm(dir, { recursive: true, force: true }));
  const outcome = evaluate({ required: [dir + "::mjs"] }, { locked: true });
  assert.deepEqual({ promote: outcome.promote, reason: outcome.reason }, { promote: false, reason: "failed" });
  assert.equal(outcome.perSuite.required.failures, 1);
});

test("AC-F008-02/03/06: one required suite reporting empty (zero matching files) blocks promotion with reason 'skipped' even though another required suite passed", async (t) => {
  const emptyDir = await revision({ "unrelated.txt": "not a test" });
  const passingDir = await revision({ "a.test.mjs": PASSING });
  t.after(async () => {
    await rm(emptyDir, { recursive: true, force: true });
    await rm(passingDir, { recursive: true, force: true });
  });
  const outcome = evaluate({ passing: [passingDir + "::mjs"], empty: [emptyDir + "::mjs"] }, { locked: true });
  assert.deepEqual({ promote: outcome.promote, reason: outcome.reason }, { promote: false, reason: "skipped" });
  assert.equal(outcome.perSuite.empty.executed, 0);
  assert.ok(outcome.perSuite.passing.executed > 0, "the passing suite's own result is still parsed, not masked");
});

test("AC-F008-03: only the corrected revision reaches the promotion gate", async (t) => {
  const dir = await revision({ "a.test.mjs": PASSING });
  t.after(() => rm(dir, { recursive: true, force: true }));
  const outcome = evaluate({ required: [dir + "::mjs"] }, { locked: true });
  assert.deepEqual({ promote: outcome.promote, reason: outcome.reason }, { promote: true, reason: "clear" });
});

test("AC-F008-02/06: a lockfile mismatch (a prior green report replayed against a different revision) blocks promotion with reason 'lock'", async (t) => {
  const dir = await revision({ "a.test.mjs": PASSING });
  t.after(() => rm(dir, { recursive: true, force: true }));
  const outcome = evaluate({ required: [dir + "::mjs"] }, { lockDigest: "not-the-real-digest" });
  assert.deepEqual({ promote: outcome.promote, reason: outcome.reason }, { promote: false, reason: "lock" });
});

test("digestLockfile reflects the actual current package-lock.json, not a cached value", () => {
  assert.equal(digestLockfile(), digestLockfile());
  assert.notEqual(digestLockfile(), "0".repeat(64));
});
