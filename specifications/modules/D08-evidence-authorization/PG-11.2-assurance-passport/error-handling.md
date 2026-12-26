# PG-11.2 · error and recovery

**Proposed diagnostic** — `ISSUANCE_MISMATCH`

Observed progression — issued → immutable record retrieved → exported.

## Failure to reproduce first

Attempted use at Warehouse B is denied while the original Warehouse A record stays visible. Reproduce the changed evidence IDs after a rerun. Capture an as-issued snapshot exactly once.

Export approved v2, rerun RT-1 with a different evidence ID and compare original and later export bytes. Confirm use-time status is computed independently. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Authorize server-side using a fresh clock and stored inputs. Never trust a supplied actor, eligibility, site override or evidence pass flag.

## Recovery sequence

1. Identify which part of the operation completed. Store canonical serialized body and digest with issuance. Authorize each export and remove secrets from the model before issuance. Include simulationOnly in all formats.
2. Block the export if original references cannot be verified. Do not substitute newer evidence.
3. Retry from a verified context. Canonical record and E remain unchanged. Current applicability is separate. Warehouse B denial preserves the earlier A authorization history.
4. Compare original and later as-issued JSON bytes, then query both site scopes. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
