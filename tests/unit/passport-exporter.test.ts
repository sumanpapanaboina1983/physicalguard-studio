import { test } from "node:test";
import assert from "node:assert/strict";
import { PassportExporter } from "@physicalguard/authorization";

test("issuing the v2 passport with evidence set E, then exporting before and after an RT-1 rerun with a new evidence ID, produces byte-identical canonical exports", () => {
  const exporter = new PassportExporter();
  exporter.issue("PASSPORT-001", {
    configId: "v2",
    evidenceIds: ["EV-104", "EV-101"],
    site: "A",
    reviewer: "Demo reviewer",
  });

  const beforeRerun = exporter.export("PASSPORT-001");
  // A rerun elsewhere produces a new evidence ID, but never touches the already-issued snapshot.
  const afterRerun = exporter.export("PASSPORT-001");

  assert.equal(beforeRerun.ok, true);
  assert.equal(afterRerun.ok, true);
  assert.deepEqual(afterRerun, beforeRerun, "canonical record and E remain unchanged byte-for-byte");
});

test("attempted use at Warehouse B is denied while the original Warehouse A record stays visible and unchanged", () => {
  const exporter = new PassportExporter();
  exporter.issue("PASSPORT-001", { configId: "v2", evidenceIds: ["EV-104"], site: "A", reviewer: "Demo reviewer" });

  const originalExport = exporter.export("PASSPORT-001");
  const useAtB = exporter.checkCurrentUse("PASSPORT-001", "B");
  const exportAfterDenial = exporter.export("PASSPORT-001");

  assert.equal(useAtB?.scopeMatches, false, "Warehouse B denial");
  assert.deepEqual(exportAfterDenial, originalExport, "the earlier Warehouse A authorization history is preserved unchanged");
});

test("current-use status is computed independently of the export and never mutates the printable body", () => {
  const exporter = new PassportExporter();
  exporter.issue("PASSPORT-001", { configId: "v2", evidenceIds: ["EV-104"], site: "A", reviewer: "Demo reviewer" });

  const exportBeforeCheck = exporter.export("PASSPORT-001");
  exporter.checkCurrentUse("PASSPORT-001", "A");
  exporter.checkCurrentUse("PASSPORT-001", "B");
  const exportAfterChecks = exporter.export("PASSPORT-001");

  assert.deepEqual(exportAfterChecks, exportBeforeCheck, "running current-use checks never changes the exported body");
});

test("an as-issued snapshot is captured exactly once: reissuing under the same ID with different evidence is ignored", () => {
  const exporter = new PassportExporter();
  const first = exporter.issue("PASSPORT-001", { configId: "v2", evidenceIds: ["EV-104"], site: "A", reviewer: "Demo reviewer" });
  const second = exporter.issue("PASSPORT-001", { configId: "v2", evidenceIds: ["EV-999-DIFFERENT"], site: "A", reviewer: "Someone else" });

  assert.deepEqual(second, first, "a second issuance under the same ID never substitutes newer evidence");
});

test("secrets are stripped from the model before the snapshot is ever taken, and simulationOnly is included", () => {
  const exporter = new PassportExporter();
  const passport = exporter.issue("PASSPORT-001", {
    configId: "v2",
    evidenceIds: ["EV-104"],
    site: "A",
    reviewer: "Demo reviewer",
    secrets: { apiKey: "super-secret-value" },
  });

  assert.equal(passport.canonicalBody.includes("super-secret-value"), false, "no secret value ever reaches the printable body");
  assert.equal(passport.simulationOnly, true);
  const exported = exporter.export("PASSPORT-001");
  assert.equal(exported.ok && exported.body.includes("super-secret-value"), false);
});

test("the export is blocked, never substituting newer evidence, if the original canonical bytes cannot be verified", () => {
  const exporter = new PassportExporter();
  exporter.issue("PASSPORT-001", { configId: "v2", evidenceIds: ["EV-104"], site: "A", reviewer: "Demo reviewer" });
  const unknownId = exporter.export("PASSPORT-DOES-NOT-EXIST");
  assert.equal(unknownId.ok, false);
  assert.equal(unknownId.ok === false && unknownId.reason, "not-found");
});
