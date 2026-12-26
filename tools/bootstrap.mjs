// Idempotent workspace bootstrap. Never touches apps/studio or apps/studio-legacy —
// those are reference-checked separately by tools/inventory.mjs (studio:compare).
// This only tracks whether local workspace install metadata is fresh, stale or hand-edited.
import { existsSync, readFileSync, writeFileSync, renameSync, mkdtempSync, rmSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { bootstrapAction } from "../packages/core/decision-probes.mjs";

export const digestFile = (p) => createHash("sha256").update(readFileSync(p)).digest("hex");

const markerName = ".pg-bootstrap.json";

export function run(root = process.cwd(), { nodeMajor = Number(process.versions.node.split(".")[0]) } = {}) {
  const markerPath = path.join(root, markerName);
  const lockPath = path.join(root, "package-lock.json");
  const existing = existsSync(markerPath);
  const lockDigest = existsSync(lockPath) ? digestFile(lockPath) : null;
  const marker = existing ? JSON.parse(readFileSync(markerPath, "utf8")) : null;
  const modified = existing && marker.lockDigest !== lockDigest;
  const decision = bootstrapAction({ nodeMajor, existing, modified });

  if (decision.action === "initialize") {
    // Prepare only missing metadata in a temp dir, then move it into place atomically
    // so a crash mid-write never leaves a half-written marker.
    const stageDir = mkdtempSync(path.join(tmpdir(), "pg-bootstrap-"));
    const stageFile = path.join(stageDir, markerName);
    writeFileSync(stageFile, JSON.stringify({ nodeMajor, lockDigest, initializedAt: new Date().toISOString() }, null, 1));
    mkdirSync(path.dirname(markerPath), { recursive: true });
    renameSync(stageFile, markerPath);
    rmSync(stageDir, { recursive: true, force: true });
  }
  // 'reuse' and 'preserve' and 'unsupported' write nothing: an intact tree is left
  // alone, and a hand-edited one is reported for manual merge rather than overwritten.
  return decision;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const decision = run();
  console.log("bootstrap: " + decision.action + " (writes=" + decision.writes + ")");
  if (decision.action === "unsupported") {
    console.error("Unsupported Node major version. physicalguard requires Node 24.");
    process.exitCode = 1;
  } else if (decision.action === "preserve") {
    console.error(markerName + " conflicts with the current lockfile. Review and merge manually; nothing was overwritten.");
  }
}
