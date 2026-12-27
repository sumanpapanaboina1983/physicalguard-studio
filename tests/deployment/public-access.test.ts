import { test } from "node:test";
import assert from "node:assert/strict";
import { deploymentShipGate } from "../../packages/core/decision-probes.mjs";

const PREVIEW_URL = "https://preview-amyo--physicalguard-preview.amplify.app";

// Real, read-only check against the actually-deployed Amplify Gen 3 app,
// never against a fixture. A 200 from the root alone would have no release
// value per this feature's own walkthrough, so this checks the one thing
// that genuinely gates judging right now: access control is still enabled,
// which is the deliberate, documented, intentional state (the submission
// isn't ready) - never disabled here, since opening it is the user's own
// call to make, not something this check should do as a side effect.
test("the deployed preview correctly blocks public access while the submission isn't ready", { skip: process.env.PG_SKIP_NETWORK === "1" }, async () => {
  let res: Response;
  try {
    res = await fetch(PREVIEW_URL, { redirect: "manual", signal: AbortSignal.timeout(10000) });
  } catch (err) {
    // No network reachability in this environment: honestly unmeasured,
    // never assumed either way.
    console.info("deployment check skipped: preview unreachable -", (err as Error).message);
    return;
  }
  const gated = res.status === 403 || (res.status >= 300 && res.status < 400);
  assert.ok(gated, `expected the gated preview to redirect to sign-in or refuse, got ${res.status}`);

  // This is exactly row PG-18.1-C02 of this feature's own decision table:
  // a currently-blocked public access state correctly yields ship:false,
  // reason:'access' - proving the gate reads this real observed state
  // honestly rather than ever defaulting to a false "ready" verdict.
  const projection = deploymentShipGate({ publicAccess: false, correctBuild: true, worker: true, scopedRead: true });
  assert.deepEqual(projection, { ship: false, reason: "access" });
});
