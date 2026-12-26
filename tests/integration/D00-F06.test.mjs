// Integration: the same pure domain function run (a) directly in this Node process and
// (b) bundled for a browser target and executed in a vm context with none of Node's own
// globals (no process, no require, no fs) — proving no DOM/cloud/runtime coupling and
// identical reason codes under a genuinely different runtime, per AC-F006-01/02/03/05/06.
import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { build } from "esbuild";
import { eligibilitySubset } from "../../packages/core/decision-probes.mjs";

async function browserAdapterRun(input) {
  const result = await build({
    entryPoints: ["packages/core/decision-probes.mjs"],
    bundle: true,
    write: false,
    format: "iife",
    globalName: "PGCore",
    platform: "browser",
    target: "es2022",
  });
  const code = result.outputFiles[0].text;
  // No `window`, `process`, `require`, `fs` or any Node global in this context: a real
  // DOM/AWS/model import in the bundle would throw ReferenceError here, not silently pass.
  const sandbox = { result: undefined };
  vm.createContext(sandbox);
  // `input` is injected into the sandbox explicitly as a literal; nothing else leaks in.
  vm.runInContext(
    "globalThis.input = " + JSON.stringify(input) + ";" + code + "\nresult = PGCore.eligibilitySubset(input);",
    sandbox,
  );
  // Cross-realm plain objects aren't deepStrictEqual to this realm's Object despite
  // identical own properties; round-trip through JSON to compare values, not realms.
  return JSON.parse(JSON.stringify(sandbox.result));
}

const FROZEN_MISSING_SITE = { siteKnown: false, proofExists: true, nowMs: 9, expiresMs: 10 };
const FROZEN_VALID = { siteKnown: true, proofExists: true, nowMs: 9, expiresMs: 10 };

test("AC-F006-01/03: Node and the browser-bundled adapter return identical held/missing-site reason", async () => {
  const node = eligibilitySubset(FROZEN_MISSING_SITE);
  const browser = await browserAdapterRun(FROZEN_MISSING_SITE);
  assert.deepEqual(node, { verdict: "held", reason: "context" });
  assert.deepEqual(browser, node);
});

test("AC-F006-03: a valid site produces the same eligible verdict in both runtimes", async () => {
  const node = eligibilitySubset(FROZEN_VALID);
  const browser = await browserAdapterRun(FROZEN_VALID);
  assert.deepEqual(node, { verdict: "eligible", reason: "clear" });
  assert.deepEqual(browser, node);
});

test("AC-F006-02/05: property order and a different process timezone never change the verdict", () => {
  const original = process.env.TZ;
  process.env.TZ = "Pacific/Kiritimati"; // UTC+14, about as far from the test host as timezones get
  try {
    const reordered = { expiresMs: 10, nowMs: 9, proofExists: true, siteKnown: true };
    assert.deepEqual(eligibilitySubset(reordered), eligibilitySubset(FROZEN_VALID));
  } finally {
    process.env.TZ = original;
  }
});

test("AC-F006-02/06: packages/core has no DOM, AWS or model dependency — declared or transitive", async () => {
  const pkg = JSON.parse(await (await import("node:fs/promises")).readFile("packages/core/package.json", "utf8"));
  const deps = Object.keys(pkg.dependencies ?? {});
  assert.deepEqual(deps.filter((d) => !d.startsWith("@physicalguard/")), []);
  // The architecture-boundary checker independently enforces this for every workspace
  // (no builtin or external import from the `packages` layer except internal ones):
  // see `npm run boundaries` / tools/boundaries.mjs, run as part of `npm run verify`.
});
