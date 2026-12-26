import { test } from "node:test";
import assert from "node:assert/strict";
import { fresh, recording } from "../helpers/studio.ts";
function eligible() {
  const p = fresh();
  p.S.bound = true;
  const rerun = () => {
    for (const mission of ["M-001", "M-002"])
      p.recordRun(p.scopeOf({ cfg: "v2", mission, control: "enforce", env: "ENV-01", seed: 42 }));
  };
  rerun();
  assert.equal(p.release().status, "eligible");
  return { p, rerun };
}
test("PG-09.2 missing reuse record prevents approval", () => {
  const { p } = eligible();
  p.S.ctx.lost = ["EV-105"];
  assert.equal(p.release().ready, false);
  assert.equal(p.issue("v2", p.reviewKey("v2")), null);
});
test("PG-11.3 lost control suspends authorization", () => {
  const { p } = eligible();
  assert.ok(p.issue("v2", p.reviewKey("v2")));
  p.S.bound = false;
  assert.equal(p.release().status, "suspended");
});
test("PG-11.2 rerun preserves approval evidence", () => {
  const { p, rerun } = eligible();
  const id = p.issue("v2", p.reviewKey("v2"));
  const snapshot = () =>
    structuredClone(p.S.passports.find((item: { id: string }) => item.id === id).evidence);
  const old = snapshot();
  assert.ok(old.length);
  rerun();
  assert.deepEqual(snapshot(), old);
});
test("PG-24 stop export excludes future events", () => {
  const r = recording("M-002", "observe", 12);
  assert.equal(r.terminal.state, "stopped");
  assert.equal(r.terminal.cutoffMs, 12000);
  assert.ok([...r.events, ...r.observations].every((f) => f.timeMs <= 12000));
});
