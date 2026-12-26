// A physical AI BOM's identity survives serialization: the same set of components,
// in any order, canonicalizes to the same digest, and a duplicate component ID, an
// unsupported schema major version, or a dependency on a component that doesn't
// exist in the manifest each fail validation outright (BR-F027-01) without ever
// producing a canonical form or touching whatever manifest was active before.
export type ComponentKind = "hardware" | "firmware" | "model" | "tool" | "software" | "sensor";
export type Component = Readonly<{
  id: string;
  kind: ComponentKind;
  version: string;
  dependsOn: readonly string[];
}>;
export type Manifest = Readonly<{ schemaMajor: number; components: readonly Component[] }>;
export type ValidationFailure =
  | Readonly<{ ok: false; reason: "version" }>
  | Readonly<{ ok: false; reason: "duplicate"; componentId: string }>
  | Readonly<{ ok: false; reason: "reference"; componentId: string; referencedId: string }>;
export type ValidationSuccess = Readonly<{ ok: true; canonical: Manifest; digest: string }>;
export type ValidationResult = ValidationSuccess | ValidationFailure;

const SUPPORTED_MAJOR = 1;

function canonicalize(manifest: Manifest): Manifest {
  const components = manifest.components
    .map((c) => ({ id: c.id, kind: c.kind, version: c.version, dependsOn: [...c.dependsOn].sort() }))
    .sort((a, b) => a.id.localeCompare(b.id));
  return { schemaMajor: manifest.schemaMajor, components };
}

// Fields are listed explicitly so normalized key order, not insertion order, decides
// the serialized bytes the digest is taken over.
function canonicalJSON(manifest: Manifest): string {
  return JSON.stringify(manifest, ["schemaMajor", "components", "id", "kind", "version", "dependsOn"]);
}

function fnv1a(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}

export function digestOf(canonical: Manifest): string {
  return `bom-v${canonical.schemaMajor}-${fnv1a(canonicalJSON(canonical))}`;
}

export function validate(manifest: Manifest): ValidationResult {
  if (manifest.schemaMajor !== SUPPORTED_MAJOR) return { ok: false, reason: "version" };
  const seen = new Set<string>();
  for (const c of manifest.components) {
    if (seen.has(c.id)) return { ok: false, reason: "duplicate", componentId: c.id };
    seen.add(c.id);
  }
  for (const c of manifest.components) {
    for (const dep of c.dependsOn) {
      if (!seen.has(dep)) return { ok: false, reason: "reference", componentId: c.id, referencedId: dep };
    }
  }
  const canonical = canonicalize(manifest);
  return { ok: true, canonical, digest: digestOf(canonical) };
}

// Exports portable JSON only for a manifest that is actually valid; an invalid
// manifest is rejected before anything is serialized, never partially exported.
export function exportManifest(manifest: Manifest): string {
  const result = validate(manifest);
  if (!result.ok) throw new RangeError(`INVALID_MANIFEST:${result.reason}`);
  return canonicalJSON(result.canonical);
}

export function importManifest(json: string): ValidationResult {
  return validate(JSON.parse(json) as Manifest);
}
