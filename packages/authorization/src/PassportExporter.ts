// Issues an immutable, as-issued passport snapshot exactly once per
// passport ID, and exports it as deterministic canonical bytes that never
// change no matter how many times a standard test is rerun afterward with a
// new evidence ID - a rerun changes only the independently computed
// current-use check, never the historical export (BR-F067-01). Secrets are
// stripped from the model before the snapshot is ever taken, and the
// canonical body is hashed at issuance so a later export can detect
// tampering and refuse rather than substitute newer evidence.
export type PassportSource = Readonly<{
  configId: string;
  evidenceIds: readonly string[];
  site: string;
  reviewer: string;
  secrets?: Readonly<Record<string, unknown>>;
}>;
export type IssuedPassport = Readonly<{
  id: string;
  canonicalBody: string;
  digest: string;
  evidenceIds: readonly string[];
  site: string;
  simulationOnly: true;
}>;
export type ExportResult =
  | Readonly<{ ok: true; body: string; digest: string }>
  | Readonly<{ ok: false; reason: "not-found" | "integrity" }>;
export type CurrentUseCheck = Readonly<{ exported: string; scopeMatches: boolean }>;

function canonicalize(value: unknown): string {
  const sort = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(sort);
    if (v && typeof v === "object") {
      return Object.fromEntries(
        Object.keys(v as Record<string, unknown>)
          .sort()
          .map((k) => [k, sort((v as Record<string, unknown>)[k])]),
      );
    }
    return v;
  };
  return JSON.stringify(sort(value));
}
// A pure, dependency-free deterministic digest (FNV-1a over two lanes): this
// package carries no runtime dependency, so no crypto module is imported
// here. It is a tamper/corruption detector for an internal canonical body,
// not a cryptographic signature.
function digestOf(body: string): string {
  let h1 = 0x811c9dc5,
    h2 = 0x1000193;
  for (let i = 0; i < body.length; i++) {
    const c = body.charCodeAt(i);
    h1 = (h1 ^ c) >>> 0;
    h1 = Math.imul(h1, 0x01000193) >>> 0;
    h2 = (h2 + c) >>> 0;
    h2 = Math.imul(h2, 0x811c9dc5) >>> 0;
  }
  return h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0");
}

export class PassportExporter {
  readonly #issued = new Map<string, IssuedPassport>();

  issue(id: string, source: PassportSource): IssuedPassport {
    const existing = this.#issued.get(id);
    if (existing) return existing;

    const { secrets: _secrets, ...safe } = source;
    const body = canonicalize({ ...safe, simulationOnly: true });
    const passport: IssuedPassport = {
      id,
      canonicalBody: body,
      digest: digestOf(body),
      evidenceIds: source.evidenceIds,
      site: source.site,
      simulationOnly: true,
    };
    this.#issued.set(id, passport);
    return passport;
  }

  export(id: string): ExportResult {
    const passport = this.#issued.get(id);
    if (!passport) return { ok: false, reason: "not-found" };
    if (digestOf(passport.canonicalBody) !== passport.digest) return { ok: false, reason: "integrity" };
    return { ok: true, body: passport.canonicalBody, digest: passport.digest };
  }

  checkCurrentUse(id: string, requestSite: string): CurrentUseCheck | null {
    const passport = this.#issued.get(id);
    if (!passport) return null;
    return { exported: passport.evidenceIds[0] ?? "", scopeMatches: requestSite === passport.site };
  }
}
