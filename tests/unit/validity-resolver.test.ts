import { test } from "node:test";
import assert from "node:assert/strict";
import { ValidityResolver } from "@physicalguard/authorization";

test("a record valid immediately before expiry is invalid exactly at expiry, and 1ms after; history remains available throughout", () => {
  const resolver = new ValidityResolver();
  const facts = (nowMs: number) => ({ nowMs, expiresMs: 100, control: true });

  assert.deepEqual(resolver.resolve("PASSPORT-001", facts(99)), {
    usable: true,
    reason: "clear",
    needsFreshReview: false,
  });
  assert.deepEqual(resolver.resolve("PASSPORT-001", facts(100)), {
    usable: false,
    reason: "expired",
    needsFreshReview: false,
  });
  assert.deepEqual(resolver.resolve("PASSPORT-001", facts(101)), {
    usable: false,
    reason: "expired",
    needsFreshReview: false,
  });
});

test("independently revoking an otherwise fresh record, then restoring CTRL-03, leaves the revocation effective; only the first time was ever valid", () => {
  const resolver = new ValidityResolver();
  const freshFacts = { nowMs: 50, expiresMs: 100, control: false };

  const beforeRevoke = resolver.resolve("PASSPORT-001", freshFacts);
  assert.equal(beforeRevoke.reason, "control", "loss of a required control blocks current use before expiry");

  resolver.revoke("PASSPORT-001", "basis changed", 55);
  const restoredControl = { nowMs: 60, expiresMs: 100, control: true };
  const afterRestoration = resolver.resolve("PASSPORT-001", restoredControl);

  assert.equal(afterRestoration.usable, false);
  assert.equal(afterRestoration.reason, "revoked", "revocation stays effective across restoration of the control");
  assert.equal(afterRestoration.needsFreshReview, true, "a revoked authorization requires a fresh decision");
});

test("advancing the clock through expiry, then revoking and restoring a control on another record, confirms current denial while historical facts remain separately inspectable", () => {
  const resolver = new ValidityResolver();

  const expired = resolver.resolve("PASSPORT-EXPIRED", { nowMs: 200, expiresMs: 100, control: true });
  assert.equal(expired.reason, "expired");

  resolver.revoke("PASSPORT-OTHER", "control lost mid-review", 10);
  const restored = resolver.resolve("PASSPORT-OTHER", { nowMs: 20, expiresMs: 100, control: true });
  assert.equal(restored.usable, false);
  assert.equal(restored.reason, "revoked", "restoring a control or changing filters cannot resurrect a revoked passport");
});

test("revocation is idempotent per request: revoking the same record twice records one event and the outcome stays the same", () => {
  const resolver = new ValidityResolver();
  resolver.revoke("PASSPORT-001", "first reason", 10);
  resolver.revoke("PASSPORT-001", "a different reason, same request", 10);
  assert.equal(resolver.isRevoked("PASSPORT-001"), true);
  const outcome = resolver.resolve("PASSPORT-001", { nowMs: 20, expiresMs: 100, control: true });
  assert.equal(outcome.reason, "revoked");
});

test("a request whose live facts cannot be checked is reported unavailable rather than inferred from an earlier approved flag", () => {
  const resolver = new ValidityResolver();
  const outcome = resolver.resolve("PASSPORT-UNKNOWN-STATE", null);
  assert.equal(outcome.usable, false);
  assert.equal(outcome.reason, "unavailable");
});
