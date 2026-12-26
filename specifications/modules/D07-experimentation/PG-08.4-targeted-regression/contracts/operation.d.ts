// Internal operation after identity resolution. Keep probe inputs separate.
export type Reason = Readonly<{
  code: string
  subject: string
  message: string
}>
export type Input = Readonly<{
  impact: ReadonlyArray<string>
  catalog: ReadonlyArray<string>
  invariants: ReadonlyArray<string>
}>
export type Result = Readonly<{
  included: ReadonlyArray<string>
  excluded: ReadonlyArray<string>
  reasons: ReadonlyArray<Reason>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
