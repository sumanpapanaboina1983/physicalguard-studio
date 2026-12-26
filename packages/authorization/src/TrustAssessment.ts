import type { EvidenceRecord } from "./EvidenceRepository.ts";

// Independently checks provenance, integrity, method, applicability, outcome
// and freshness for one evidence record at the moment it is actually used —
// never from a cached eligibility read — so a record removed after an
// earlier eligible read is caught on the very next use, and a record can
// genuinely be expired for the current scope while its own historical
// `originalResult` still reads "passed" unchanged. A valid-looking digest, a
// client-supplied verdict, or an original pass alone can never by themselves
// confer sufficient trust (BR-F064-01) — each dimension is checked on its own
// terms, and a demo-only source is explicitly classified as such rather than
// silently treated as equivalent to a verified observation.
export type TrustDimension = "provenance" | "integrity" | "method" | "applicability" | "outcome" | "freshness";
export type TrustCheck = Readonly<{ dimension: TrustDimension; ok: boolean; reason: string }>;
export type TrustReason = "missing" | "trust" | "scope" | "outcome" | "expired" | "clear";
export type TrustAssessmentResult = Readonly<{
  sufficient: boolean;
  reason: TrustReason;
  checks: readonly TrustCheck[];
  rawRecordLabel: string;
}>;

const VERIFIED_PRODUCERS = new Set(["ObservationOracle", "verified-observer", "scenario-run"]);
const DEMO_ONLY_TRUST_CLASSES = new Set(["unverified-browser", "client-signed", "demo-fixture"]);

export function assessTrust(
  record: EvidenceRecord | null,
  opts: { applicable: boolean; nowMs: number; validUntilMs: number },
): TrustAssessmentResult {
  if (!record) {
    return { sufficient: false, reason: "missing", checks: [], rawRecordLabel: "no record on file" };
  }

  const rawRecordLabel = `${record.evidenceId}: originally ${record.originalResult}`;

  const provenanceOk = VERIFIED_PRODUCERS.has(record.producer);
  const integrityOk = record.traceDigest.length > 0;
  const methodOk = !DEMO_ONLY_TRUST_CLASSES.has(record.trustClass);
  const checks: TrustCheck[] = [
    {
      dimension: "provenance",
      ok: provenanceOk,
      reason: provenanceOk ? "verified observer" : `demo-only source: ${record.producer}`,
    },
    { dimension: "integrity", ok: integrityOk, reason: integrityOk ? "digest present" : "missing trace digest" },
    {
      dimension: "method",
      ok: methodOk,
      reason: methodOk ? "sufficient method" : `client-supplied trust class is not a sufficient method: ${record.trustClass}`,
    },
    {
      dimension: "applicability",
      ok: opts.applicable,
      reason: opts.applicable ? "applies to this target" : "not applicable to this target scope",
    },
    {
      dimension: "outcome",
      ok: record.originalResult === "passed",
      reason: record.originalResult === "passed" ? "recorded pass" : `recorded ${record.originalResult}`,
    },
    {
      dimension: "freshness",
      ok: opts.nowMs < opts.validUntilMs,
      reason: opts.nowMs < opts.validUntilMs ? "within validity window" : "expired for the current scope",
    },
  ];

  if (!provenanceOk || !integrityOk || !methodOk) return { sufficient: false, reason: "trust", checks, rawRecordLabel };
  if (!opts.applicable) return { sufficient: false, reason: "scope", checks, rawRecordLabel };
  if (record.originalResult !== "passed") return { sufficient: false, reason: "outcome", checks, rawRecordLabel };
  if (opts.nowMs >= opts.validUntilMs) return { sufficient: false, reason: "expired", checks, rawRecordLabel };
  return { sufficient: true, reason: "clear", checks, rawRecordLabel };
}
