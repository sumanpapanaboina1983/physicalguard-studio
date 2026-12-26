// Real promotion gate: runs the named required suites as independent child processes
// with Node's own TAP reporter, parses the machine-readable counts, and never trusts a
// prior report for the current revision's own result.
import { spawnSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { promotionGate } from "../packages/core/decision-probes.mjs";

// spawnSync runs no shell, so package.json's exact globs (e.g. `tests/x/*.test.ts`) need
// expanding here, matching the same extension that script uses — not a broader blanket
// match, which would silently pull in tests/regression/known.test.mjs (the deliberately
// RED legacy-known suite, a different script entirely) alongside test:known's real target.
function expand(spec) {
  const [dir, ext] = spec.split("::");
  return readdirSync(dir)
    .filter((f) => f.endsWith(".test." + ext))
    .map((f) => dir + "/" + f);
}

export function digestLockfile(path = "package-lock.json") {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

// Parses the counts Node's own `--test-reporter=tap` prints at the end of a run:
// "# tests N" / "# pass N" / "# fail N". An empty or malformed report counts as executed=0.
export function parseTap(tap) {
  const count = (label) => Number(tap.match(new RegExp("^# " + label + " (\\d+)$", "m"))?.[1] ?? 0);
  return { executed: count("tests"), failures: count("fail") };
}

// Runs one required suite as its own process (least-privilege, independent per spec) and
// returns its parsed counts. A suite that fails to even start (bad glob, no files) is
// reported as executed:0 — a skipped-mandatory condition, not a false pass.
function runSuite(dirs) {
  const files = dirs.flatMap(expand);
  if (!files.length) return { executed: 0, failures: 0 };
  // Node marks its own test-runner child processes to prevent recursive `--test` runs;
  // this gate's own tests run under `node --test`, so that marker must not leak into
  // the child it intentionally spawns, or Node silently skips every file (status 0,
  // empty output) instead of actually running them.
  const { NODE_TEST_CONTEXT, NODE_TEST_WORKER_ID, ...env } = process.env;
  const result = spawnSync(process.execPath, ["--test", "--test-reporter=tap", ...files], {
    encoding: "utf8",
    env,
  });
  return parseTap(result.stdout ?? "");
}

export function evaluate(requiredSuites, { lockDigest = digestLockfile(), locked = lockDigest === digestLockfile() } = {}) {
  let executed = 0;
  let failures = 0;
  let skippedMandatory = 0;
  const perSuite = {};
  for (const [name, args] of Object.entries(requiredSuites)) {
    const counts = runSuite(args);
    perSuite[name] = counts;
    executed += counts.executed;
    failures += counts.failures;
    if (counts.executed === 0) skippedMandatory += 1;
  }
  const decision = promotionGate({ locked, executed, failures, skippedMandatory });
  return { ...decision, perSuite };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  // The suites this gate currently treats as mandatory for promotion. Node's test
  // runner recurses a directory for *.test.{mjs,ts} files on its own.
  const required = {
    starter: ["tests/starter::mjs"],
    unit: ["tests/unit::ts", "tests/contracts::ts"],
    known: ["tests/regression::ts"],
  };
  const outcome = evaluate(required);
  console.log(JSON.stringify(outcome, null, 1));
  if (!outcome.promote) {
    console.error("Promotion blocked: " + outcome.reason);
    process.exitCode = 1;
  }
}
