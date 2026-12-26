// Internal operation after identity resolution. Keep probe inputs separate.
export type Assessment = Readonly<{
  fingerprint: string
  status: string
  reasons: ReadonlyArray<Reason>
  evidenceRefs: ReadonlyArray<string>
}>
export type Edge = Readonly<{
  from: string
  to: string
  kind: string
}>
export type Reason = Readonly<{
  code: string
  subject: string
  message: string
}>
export type Input = Readonly<{
  changeId: string
  reverseIndex: ReadonlyArray<Edge>
  priorAssessment: Assessment
}>
export type Result = Readonly<{
  requirements: ReadonlyArray<string>
  cacheUsed: boolean
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
