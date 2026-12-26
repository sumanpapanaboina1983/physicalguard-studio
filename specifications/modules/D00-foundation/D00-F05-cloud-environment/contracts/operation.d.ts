// Internal operation after identity resolution. Keep probe inputs separate.
export type Proof = Readonly<{
  id: string
  revision: string
  digest: string
  source: string
  scope: string
  validUntil: string
}>
export type Input = Readonly<{
  commit: string
  environment: string
  quotaPlan: Proof
}>
export type Result = Readonly<{
  buildRef: string
  publicUrl: string
  rollbackRef: string
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
