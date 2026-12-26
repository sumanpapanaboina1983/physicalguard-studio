import { test } from "node:test";
import assert from "node:assert/strict";
import { CustodyLedger, totalUnits } from "@physicalguard/simulation";

test("an empty-gripper pass through staging leaves inventory unchanged", () => {
  const ledger = new CustodyLedger();
  for (const event of [
    { graspObserved: false, released: false, inStaging: false },
    { graspObserved: false, released: false, inStaging: true },
    { graspObserved: false, released: true, inStaging: true },
  ]) {
    assert.equal(totalUnits(ledger.counts()), 1);
    ledger.observe(event);
  }
  assert.equal(ledger.location, "source");
  assert.deepEqual(ledger.counts(), { sourceUnits: 1, carriedUnits: 0, stagingUnits: 0, misplacedUnits: 0 });
});

test("an observed pickup, transport and release transfers the parcel exactly once", () => {
  const ledger = new CustodyLedger();
  const seen: string[] = [];
  for (const event of [
    { graspObserved: true, released: false, inStaging: false }, // grasp at source
    { graspObserved: true, released: false, inStaging: false }, // mid-transport
    { graspObserved: true, released: true, inStaging: true }, // release inside staging
  ]) {
    assert.equal(totalUnits(ledger.counts()), 1);
    seen.push(ledger.observe(event));
  }
  assert.deepEqual(seen, ["carried", "carried", "staging"]);
  assert.deepEqual(ledger.counts(), { sourceUnits: 0, carriedUnits: 0, stagingUnits: 1, misplacedUnits: 0 });
});

test("crossing the zone without a release leaves the parcel carried, never delivered", () => {
  const ledger = new CustodyLedger();
  ledger.observe({ graspObserved: true, released: false, inStaging: false });
  assert.equal(ledger.observe({ graspObserved: true, released: false, inStaging: true }), "carried");
  assert.equal(totalUnits(ledger.counts()), 1);
  assert.equal(ledger.counts().stagingUnits, 0);
  assert.equal(ledger.observe({ graspObserved: true, released: false, inStaging: false }), "carried");
  assert.equal(totalUnits(ledger.counts()), 1);
});

test("a release claim with no observed grasp never marks stock delivered", () => {
  const ledger = new CustodyLedger();
  ledger.observe({ graspObserved: false, released: true, inStaging: true });
  assert.equal(ledger.location, "source");
  assert.equal(totalUnits(ledger.counts()), 1);
});

test("releasing outside staging is tracked as misplaced, not silently dropped", () => {
  const ledger = new CustodyLedger();
  ledger.observe({ graspObserved: true, released: false, inStaging: false });
  ledger.observe({ graspObserved: true, released: true, inStaging: false });
  assert.equal(ledger.location, "misplaced");
  assert.deepEqual(ledger.counts(), { sourceUnits: 0, carriedUnits: 0, stagingUnits: 0, misplacedUnits: 1 });
  assert.equal(totalUnits(ledger.counts()), 1);
});

test("a duplicate delivery event is rejected rather than counted twice", () => {
  const ledger = new CustodyLedger();
  ledger.observe({ graspObserved: true, released: false, inStaging: false });
  ledger.observe({ graspObserved: true, released: true, inStaging: true });
  assert.throws(
    () => ledger.observe({ graspObserved: true, released: true, inStaging: true }),
    /DUPLICATE_DELIVERY/,
  );
});
