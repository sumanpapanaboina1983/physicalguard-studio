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
  p.S.bench = p.runBenchmark();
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
test("D01-F06 a known node keeps its own ID selected on both the graph and list view", () => {
  const p = fresh();
  const graphMode = p.resolveAssuranceNode("v1", "auth", true);
  const listMode = p.resolveAssuranceNode("v1", "auth", false);
  assert.equal(graphMode.view, "graph");
  assert.equal(graphMode.selected, "auth");
  assert.equal(listMode.view, "list");
  assert.equal(listMode.selected, "auth", "switching visual modes preserves the selection");
});
test("D01-F06 an unknown node always resolves to the unresolved view with no selection, even when the canvas is available", () => {
  const p = fresh();
  const result = p.resolveAssuranceNode("v1", "a-stale-node-id-from-before-a-config-switch", true);
  assert.equal(result.view, "unresolved");
  assert.equal(result.selected, "none");
});
test("D01-F06 a null node (no prior selection) resolves to the configuration's own default node, never unresolved", () => {
  const p = fresh();
  const v1default = p.resolveAssuranceNode("v1", null, true);
  const v2default = p.resolveAssuranceNode("v2", null, true);
  assert.equal(v1default.view, "graph");
  assert.equal(v1default.selected, "auth");
  assert.equal(v2default.selected, "as4");
});
