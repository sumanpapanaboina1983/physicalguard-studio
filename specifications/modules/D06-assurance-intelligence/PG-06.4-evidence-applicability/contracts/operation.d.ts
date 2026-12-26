// Internal operation after identity resolution. Keep probe inputs separate.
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
export type Input = Readonly<{
  record: Proof
  targetScope: string
  dependencyRefs: ReadonlyArray<string>
  now: string
}>
export type Result = Readonly<{
  status: string
  reasons: ReadonlyArray<Reason>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
