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
  revision: string
  commands: ReadonlyArray<string>
  licenses: ReadonlyArray<string>
  assets: ReadonlyArray<string>
}>
export type Result = Readonly<{
  inventory: ReadonlyArray<Proof>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
