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
  ruleVersion: string
  teamSize: number
  category: string
  requirements: ReadonlyArray<Proof>
}>
export type Result = Readonly<{
  blockers: ReadonlyArray<Reason>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
