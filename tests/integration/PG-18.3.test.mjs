// Integration: the real specifications/hackathon/register.json rows are checked against
// their own evidence files on disk, not against a fixture's expected output.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { preflight, localEvidence } from "../../infrastructure/register.mjs";
import { complianceEvidenceGate } from "../../packages/core/decision-probes.mjs";

const loadRegister = () => JSON.parse(readFileSync("specifications/hackathon/register.json", "utf8"));
const checkedRows = () => localEvidence(loadRegister(), (path) => readFileSync(path, "utf8"));
test("unavailable historical evidence holds every affected item in the local readiness check", () => {
  const rows = loadRegister();
  const checked = checkedRows();
  const issues = preflight(checked);
  const claims = rows.filter((r) => r.status === "verified");
  assert.ok(claims.length > 0);
  for (const row of claims) {
    const {filePath,anchor} = splitArtifact(row.artifact);
    const present = existsSync(filePath);
    if (!present) {
      // Only this known external report may be absent from a source checkout.
      assert.equal(filePath, "evidence/hackathon-compliance/3.0.0/D00-F02/verification-report.md");
      assert.ok(["HC02","HC03","HC04"].includes(row.id));
    } else {
      assert.ok(readFileSync(filePath,"utf8").includes(`<a id="${anchor}">`));
    }
    assert.equal(issues.includes(row.id + " pending review"), !present);
  }
  const sample = [claims[0]];
  const anchor = splitArtifact(sample[0].artifact).anchor;
  assert.equal(localEvidence(sample, () => "").at(0).status, "pending");
  assert.equal(localEvidence(sample, () => `<a id="${anchor}">`).at(0).status, "verified");
});
const CURRENT_REVISION = JSON.parse(readFileSync("package.json", "utf8")).version;

function splitArtifact(artifact) {
  const [filePath, anchor] = artifact.split("#");
  return { filePath, anchor };
}

test("every verified row's artifact file actually exists on disk (reachable)", () => {
  const rows = checkedRows().filter((r) => r.status === "verified");
  for (const row of rows) {
    const { filePath } = splitArtifact(row.artifact);
    const projection = complianceEvidenceGate({ reachable: existsSync(filePath), redacted: true, revisionMatches: true, distinctUse: true });
    assert.equal(projection.decision, "reviewable", `${row.id}'s artifact file ${filePath} must exist`);
  }
});

test("every verified row's anchor actually resolves inside its artifact file", () => {
  const rows = checkedRows().filter((r) => r.status === "verified");
  for (const row of rows) {
    const { filePath, anchor } = splitArtifact(row.artifact);
    assert.ok(anchor, `${row.id} must name a specific anchor, not just a whole file`);
    const content = readFileSync(filePath, "utf8");
    assert.match(content, new RegExp(`<a id="${anchor}">`), `${row.id}'s anchor #${anchor} must exist in ${filePath}`);
  }
});

test("every verified row's revision matches the current package revision", () => {
  const rows = loadRegister().filter((r) => r.status === "verified");
  for (const row of rows) {
    const projection = complianceEvidenceGate({ reachable: true, redacted: true, revisionMatches: row.revision === CURRENT_REVISION, distinctUse: true });
    assert.equal(projection.decision, "reviewable", `${row.id}'s recorded revision (${row.revision}) must match the live package revision (${CURRENT_REVISION})`);
  }
});

test("no two verified rows share the exact same artifact anchor (distinct use)", () => {
  const rows = loadRegister().filter((r) => r.status === "verified");
  const byArtifact = new Map();
  for (const row of rows) {
    const prior = byArtifact.get(row.artifact);
    const projection = complianceEvidenceGate({ reachable: true, redacted: true, revisionMatches: true, distinctUse: !prior });
    assert.equal(projection.decision, "reviewable", `${row.id} must not reuse ${prior ?? ""}'s exact evidence anchor`);
    byArtifact.set(row.artifact, row.id);
  }
});

test("the real HC03/HC04 near-duplicate this slice found is now caught by preflight and stays fixed", () => {
  const rows = loadRegister();
  // preflight on the real, current register must report no HC04 duplicate issue.
  assert.ok(!preflight(rows).some((msg) => msg.startsWith("HC04")));
  // Reverting HC04's artifact back to HC03's (the exact bug this slice fixed) must be
  // caught again, proving the regression guard actually fires rather than always passing.
  const hc03 = rows.find((r) => r.id === "HC03");
  const broken = rows.map((r) => (r.id === "HC04" ? { ...r, artifact: hc03.artifact } : r));
  assert.ok(preflight(broken).includes("HC04 needs distinct deployment evidence or anchor"));
});

test("no verified row's artifact file contains an exposed secret-shaped identifier", () => {
  const rows = loadRegister().filter((r) => r.status === "verified" && existsSync(splitArtifact(r.artifact).filePath));
  const files = new Set(rows.map((r) => splitArtifact(r.artifact).filePath));
  for (const filePath of files) {
    const content = readFileSync(filePath, "utf8");
    // AWS secret access keys are 40 base64-ish characters; access key ids start AKIA/ASIA.
    assert.doesNotMatch(content, /AKIA[0-9A-Z]{16}/, `${filePath} must not contain an AWS access key id`);
    assert.doesNotMatch(content, /\bASIA[0-9A-Z]{16}\b/, `${filePath} must not contain an AWS temporary access key id`);
  }
});
