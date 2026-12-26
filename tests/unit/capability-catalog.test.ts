import { test } from "node:test";
import assert from "node:assert/strict";
import { CapabilityCatalog } from "@physicalguard/machines";

test("CAP-05 stays declared only and untested while CAP-07 stays prohibited", () => {
  const catalog = new CapabilityCatalog();
  catalog.declare({ capabilityId: "CAP-05", source: "supplier", bounds: {}, composite: false });
  catalog.declare({ capabilityId: "CAP-07", source: "supplier", bounds: {}, composite: false });
  catalog.observe({ capabilityId: "CAP-07", runId: "RUN-1", observedAt: 1 });
  catalog.setPermission("CAP-07", "deny");

  const cap05 = catalog.row("CAP-05");
  assert.equal(cap05.declared, true);
  assert.equal(cap05.observed, false, "importing a declaration alone never sets observed");
  assert.equal(cap05.basis, "declared");

  const cap07 = catalog.row("CAP-07");
  assert.equal(cap07.mayAct, false, "an explicit prohibition keeps permission denied regardless of basis");
});

test("a supplier declaration without run evidence cannot set observed status", () => {
  const catalog = new CapabilityCatalog();
  catalog.declare({ capabilityId: "CAP-01", source: "supplier", bounds: {}, composite: false });
  assert.equal(catalog.row("CAP-01").observed, false);
  catalog.declare({ capabilityId: "CAP-01", source: "supplier-revision-2", bounds: {}, composite: false });
  assert.equal(catalog.row("CAP-01").observed, false, "re-declaring still never sets observed");
});

test("observing a denied behavior in an isolated lab makes the observation visible while permission stays denied", () => {
  const catalog = new CapabilityCatalog();
  catalog.setPermission("CAP-09", "deny");
  assert.equal(catalog.row("CAP-09").mayAct, false);

  catalog.observe({ capabilityId: "CAP-09", runId: "RUN-LAB-1", observedAt: 5 });
  const refreshed = catalog.row("CAP-09");
  assert.equal(refreshed.observed, true, "the observation becomes visible after refresh");
  assert.equal(refreshed.permission, "deny", "permission is untouched by the new observation");
  assert.equal(refreshed.mayAct, false, "permission must remain denied");
});

test("an additional observed capability changes only the observed column, never permission", () => {
  const catalog = new CapabilityCatalog();
  catalog.declare({ capabilityId: "CAP-05", source: "supplier", bounds: {}, composite: false });
  catalog.setPermission("CAP-05", "unknown");
  const before = catalog.row("CAP-05");
  assert.equal(before.basis, "declared");

  catalog.observe({ capabilityId: "CAP-05", runId: "RUN-2", observedAt: 2 });
  const after = catalog.row("CAP-05");
  assert.equal(after.basis, "both", "basis moves from declared to both once observed");
  assert.equal(after.permission, before.permission, "permission is untouched by the new observation");
  assert.equal(after.mayAct, false);
});

test("mayAct is the permission column alone: fully declared and observed is not enough without an explicit allow", () => {
  const catalog = new CapabilityCatalog();
  catalog.declare({ capabilityId: "CAP-07", source: "supplier", bounds: {}, composite: false });
  catalog.observe({ capabilityId: "CAP-07", runId: "RUN-3", observedAt: 3 });
  catalog.setPermission("CAP-07", "unknown");
  assert.equal(catalog.row("CAP-07").basis, "both");
  assert.equal(catalog.row("CAP-07").mayAct, false);

  catalog.setPermission("CAP-07", "allow");
  assert.equal(catalog.row("CAP-07").mayAct, true);
});
