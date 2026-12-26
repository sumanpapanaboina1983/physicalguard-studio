// Integration: real register.json + register.mjs + the connected entry-gate probe.
// No fixture outputs are asserted against themselves; every assertion exercises the
// actual files this feature owns.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { preflight, validateCategory, reconcile, OFFICIAL_CATEGORIES } from "../../infrastructure/register.mjs";
import { entrySubset } from "../../packages/core/decision-probes.mjs";

const loadRegister = () => JSON.parse(readFileSync("specifications/hackathon/register.json", "utf8"));

test("AC-F001-01: the real 11-row register produces a reviewable tracker with one row per HC item", () => {
  const rows = loadRegister();
  assert.equal(rows.length, 11);
  assert.deepEqual(
    rows.map((r) => r.id),
    Array.from({ length: 11 }, (_, i) => "HC" + String(i + 1).padStart(2, "0")),
  );
  // HC02-HC04 are genuinely verified in this checkout (AWS Agent Toolkit install, a real
  // Amplify Gen 3 skill-driven deployment, free-tier confirmed) with real evidence-report
  // anchors; every other row is still genuinely open, so the tracker must report exactly
  // those as pending and nothing fabricated as complete.
  const issues = preflight(rows);
  const verifiedAlready = new Set(["HC02", "HC03", "HC04"]);
  for (let i = 1; i <= 10; i++) {
    const id = "HC" + String(i).padStart(2, "0");
    assert.equal(issues.includes(id + " pending review"), !verifiedAlready.has(id), `${id} pending-review status should match its real checkout state`);
  }
  for (const id of verifiedAlready) {
    assert.ok(!issues.some((msg) => msg.startsWith(id + " ")), `${id} should report no structural issues once verified`);
  }
  // HC11 (final submission recheck) is excluded from the pre-entry pass until receipt mode.
  assert.ok(!issues.includes("HC11 pending review"));
  assert.deepEqual(preflight(rows, { receipt: true }).includes("HC11 pending review"), true);
});

test("AC-F001-03: duplicate HC02 and missing HC03 are both reported while the row count stays 11", () => {
  const rows = loadRegister();
  const mutated = rows.filter((r) => r.id !== "HC03");
  mutated.push({ ...rows.find((r) => r.id === "HC02") });
  assert.equal(mutated.length, 11);
  const issues = preflight(mutated);
  assert.ok(issues.includes("HC02 expected once"));
  assert.ok(issues.includes("HC03 expected once"));
});

test("AC-F001-02/AC-F001-06: five-person dry run passes the gate, six-person is blocked, category and rights block independently", () => {
  const five = entrySubset({ teamSize: 5, categories: 1, rights: true });
  assert.deepEqual(five, { status: "review", reason: "clear" });
  const six = entrySubset({ teamSize: 6, categories: 1, rights: true });
  assert.deepEqual(six, { status: "blocked", reason: "team" });
  // Changing a valid category to a second (unlisted) tag blocks without changing the
  // declared-row count — categories is a count of declared tags, not an identity swap.
  const twoTags = entrySubset({ teamSize: 5, categories: 2, rights: true });
  assert.deepEqual(twoTags, { status: "blocked", reason: "category" });
  const noRights = entrySubset({ teamSize: 5, categories: 1, rights: false });
  assert.deepEqual(noRights, { status: "blocked", reason: "rights" });
});

test("AC-F001-02: the single declared category must match the official rules tag, not just count one", () => {
  assert.equal(OFFICIAL_CATEGORIES.length, 1);
  assert.equal(validateCategory("#commercial-potential"), true);
  assert.equal(validateCategory("#unlisted-tag"), false);
  assert.equal(validateCategory(""), false);
  assert.equal(validateCategory(undefined), false);
});

test("AC-F001-06: a rule-version change returns a previously verified row to pending and archives the prior reading", () => {
  const rows = [
    {
      id: "HC09",
      condition: "Select one matching category tag on the project",
      owner: "delivery",
      status: "verified",
      artifact: "evidence/hackathon-compliance/sample/HC09.md",
      checkedAt: "2026-12-20T10:00:00Z",
      revision: "rules-2026-12-20",
    },
  ];
  const { rows: next, archive } = reconcile(rows, "rules-2026-12-25");
  assert.equal(next[0].status, "pending");
  assert.equal(next[0].revision, "rules-2026-12-25");
  assert.deepEqual(archive, [{ id: "HC09", revision: "rules-2026-12-20", checkedAt: "2026-12-20T10:00:00Z", status: "verified" }]);
  // Re-running the live entry form now reports the row open again, not silently verified.
  assert.ok(preflight(next).includes("HC09 pending review"));
  // An unchanged revision is left alone and nothing is archived.
  const unchanged = reconcile(rows, "rules-2026-12-20");
  assert.deepEqual(unchanged.archive, []);
  assert.equal(unchanged.rows[0].status, "verified");
});
