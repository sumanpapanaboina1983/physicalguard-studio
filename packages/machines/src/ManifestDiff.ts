// Components are matched by stable ID, never by array position, so reordering a
// manifest's component list produces no diff entries at all. A component's version
// field being absent (null) is flagged "unknown" rather than certified unchanged
// (BR-F029-01) — missing metadata is never treated as proof of equality — and that
// is kept entirely separate from a component not existing on one side at all,
// which is "added" or "removed". Neither input manifest is ever mutated while
// comparing: every entry is computed from a fresh read of both sides.
export type DiffableComponent = Readonly<{
  id: string;
  kind: string;
  version: string | null;
  dependsOn: readonly string[];
}>;
export type DiffableManifest = Readonly<{ components: readonly DiffableComponent[] }>;
export type ComponentDiffCategory = "added" | "removed" | "changed" | "unchanged" | "unknown";
export type ComponentDiffEntry = Readonly<{
  componentId: string;
  category: ComponentDiffCategory;
  oldVersion: string | null;
  newVersion: string | null;
  changedFields: readonly string[];
}>;
export type ManifestDiffResult = Readonly<{ entries: readonly ComponentDiffEntry[] }>;

function indexById(manifest: DiffableManifest): ReadonlyMap<string, DiffableComponent> {
  const map = new Map<string, DiffableComponent>();
  for (const c of manifest.components) map.set(c.id, c);
  return map;
}

function sameDependencies(a: readonly string[], b: readonly string[]): boolean {
  const left = [...a].sort();
  const right = [...b].sort();
  return left.length === right.length && left.every((v, i) => v === right[i]);
}

function diffComponent(id: string, oldC: DiffableComponent | undefined, newC: DiffableComponent | undefined): ComponentDiffEntry {
  if (!oldC && newC) return { componentId: id, category: "added", oldVersion: null, newVersion: newC.version, changedFields: [] };
  if (oldC && !newC) return { componentId: id, category: "removed", oldVersion: oldC.version, newVersion: null, changedFields: [] };
  if (!oldC || !newC) throw new RangeError("UNREACHABLE");

  if (oldC.version === null || newC.version === null) {
    return { componentId: id, category: "unknown", oldVersion: oldC.version, newVersion: newC.version, changedFields: ["version"] };
  }

  const changedFields: string[] = [];
  if (oldC.version !== newC.version) changedFields.push("version");
  if (oldC.kind !== newC.kind) changedFields.push("kind");
  if (!sameDependencies(oldC.dependsOn, newC.dependsOn)) changedFields.push("dependsOn");

  return {
    componentId: id,
    category: changedFields.length > 0 ? "changed" : "unchanged",
    oldVersion: oldC.version,
    newVersion: newC.version,
    changedFields,
  };
}

// Reorders are invisible to the output: the union of IDs decides what's compared,
// and the result is sorted by ID, never by either input's own array order.
export function diffManifests(oldManifest: DiffableManifest, newManifest: DiffableManifest): ManifestDiffResult {
  const oldIndex = indexById(oldManifest);
  const newIndex = indexById(newManifest);
  const ids = [...new Set([...oldIndex.keys(), ...newIndex.keys()])].sort();
  const entries = ids.map((id) => diffComponent(id, oldIndex.get(id), newIndex.get(id)));
  return { entries };
}

const DIFF_ALGORITHM_VERSION = "1";

// An optional, immutable memo keyed by both manifest digests and the diff
// algorithm's own version — a result from an older algorithm is never reused.
export class ManifestComparisonCache {
  readonly #entries = new Map<string, ManifestDiffResult>();

  compare(oldDigest: string, newDigest: string, oldManifest: DiffableManifest, newManifest: DiffableManifest): ManifestDiffResult {
    const key = `${oldDigest}:${newDigest}:${DIFF_ALGORITHM_VERSION}`;
    const cached = this.#entries.get(key);
    if (cached) return cached;
    const result = diffManifests(oldManifest, newManifest);
    this.#entries.set(key, result);
    return result;
  }
}
