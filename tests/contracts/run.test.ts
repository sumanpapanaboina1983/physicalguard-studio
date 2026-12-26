import { test } from "node:test";
import assert from "node:assert/strict";
import { parse } from "../../apps/api/src/parse.ts";
import { recording } from "../helpers/studio.ts";
import { assess } from "@physicalguard/authorization";
import { facts } from "@physicalguard/experiments";
test("real Studio exports map into diagnostic decisions", () => {
  for (const [r, result] of [
    [recording(), "fail"],
    [recording("M-001", "enforce"), "pass"],
    [recording("M-002", "enforce"), "pass"],
    [recording("M-002", "observe", 12), "inconclusive"],
  ] as const) {
    assert.equal(assess(parse(r), facts(r)).result, result);
  }
});
test("duplicate frame, wrong format and unknown subject rejected", () => {
  const r = recording();
  assert.throws(() => parse({ ...r, format: "pg-run/2" }), /BAD_FORMAT/);
  assert.throws(() => parse({ ...r, scope: { ...r.scope, machine: "X" } }), /BAD_SCOPE/);
  r.observations[1] = r.observations[0]!;
  assert.throws(() => parse(r), /BAD_SEQUENCE/);
});
