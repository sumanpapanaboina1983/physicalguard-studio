import { test } from "node:test";
import assert from "node:assert/strict";
import { validate, exportManifest, importManifest, type Manifest } from "@physicalguard/machines";

const twoComponent = (): Manifest => ({
  schemaMajor: 1,
  components: [
    { id: "A", kind: "hardware", version: "1.0.0", dependsOn: [] },
    { id: "B", kind: "firmware", version: "2.0.0", dependsOn: ["A"] },
  ],
});

test("export then reimport preserves component identities, versions and the canonical digest", () => {
  const original = validate(twoComponent());
  assert.equal(original.ok, true);
  if (!original.ok) return;
  const json = exportManifest(twoComponent());
  const reimported = importManifest(json);
  assert.equal(reimported.ok, true);
  if (!reimported.ok) return;
  assert.deepEqual(reimported.canonical, original.canonical);
  assert.equal(reimported.digest, original.digest);
});

test("the digest is order-independent: permuting component order never changes it", () => {
  const m = twoComponent();
  const reversed: Manifest = { schemaMajor: 1, components: [...m.components].reverse() };
  const a = validate(m);
  const b = validate(reversed);
  assert.equal(a.ok, true);
  assert.equal(b.ok, true);
  if (a.ok && b.ok) assert.equal(a.digest, b.digest);
});

test("a dangling reference identifies both the owning and the referenced component", () => {
  const m: Manifest = {
    schemaMajor: 1,
    components: [
      { id: "A", kind: "hardware", version: "1.0.0", dependsOn: [] },
      { id: "B", kind: "firmware", version: "2.0.0", dependsOn: ["C"] },
    ],
  };
  const result = validate(m);
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.reason, "reference");
  assert.equal(result.componentId, "B");
  assert.equal((result as { referencedId?: string }).referencedId, "C");
});

test("a duplicate component ID fails without ever producing a canonical manifest", () => {
  const m: Manifest = {
    schemaMajor: 1,
    components: [
      { id: "A", kind: "hardware", version: "1.0.0", dependsOn: [] },
      { id: "A", kind: "software", version: "1.0.0", dependsOn: [] },
    ],
  };
  const result = validate(m);
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.reason, "duplicate");
  assert.equal(result.componentId, "A");
});

test("an unsupported schema major version fails before anything else is checked", () => {
  const m: Manifest = { schemaMajor: 2, components: [] };
  const result = validate(m);
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.reason, "version");
});

test("changing only one component's version changes the digest", () => {
  const a = validate(twoComponent());
  const bumped: Manifest = {
    schemaMajor: 1,
    components: [
      { id: "A", kind: "hardware", version: "1.0.0", dependsOn: [] },
      { id: "B", kind: "firmware", version: "2.0.1", dependsOn: ["A"] },
    ],
  };
  const b = validate(bumped);
  assert.equal(a.ok, true);
  assert.equal(b.ok, true);
  if (a.ok && b.ok) assert.notEqual(a.digest, b.digest);
});

test("exporting an invalid manifest throws rather than producing partial output", () => {
  const invalid: Manifest = { schemaMajor: 1, components: [{ id: "A", kind: "hardware", version: "1", dependsOn: ["ghost"] }] };
  assert.throws(() => exportManifest(invalid), RangeError);
});

test("repeating validation on the same manifest yields the same canonical form and digest every time", () => {
  const m = twoComponent();
  const first = validate(m);
  const second = validate(m);
  assert.deepEqual(first, second);
});
