// Internal operation after identity resolution. Keep probe inputs separate.
export type Assessment = Readonly<{
  fingerprint: string
  status: string
  reasons: ReadonlyArray<Reason>
  evidenceRefs: ReadonlyArray<string>
}>
export type Proof = Readonly<{
  id: string
  revision: string
  digest: string
  source: string
  scope: string
  validUntil: string
}>
export type Reason = Readonly<{
  code: string
  subject: string
  message: string
}>
export type Snapshot = Readonly<{
  id: string
  digest: string
  machineId: string
  configRef: string
  layoutRef: string
  scope: string
  policyRef: string
}>
export type Input = Readonly<{
  snapshot: Snapshot
  requirements: ReadonlyArray<string>
  evidence: ReadonlyArray<Proof>
  clock: string
}>
export type Result = Readonly<{
  assessment: Assessment
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
