// Internal operation after identity resolution. Keep probe inputs separate.
export type Change = Readonly<{
  path: string
  before: string
  after: string
}>
export type Input = Readonly<{
  baseRef: string
  candidateRef: string
}>
export type Result = Readonly<{
  added: ReadonlyArray<string>
  removed: ReadonlyArray<string>
  changed: ReadonlyArray<Change>
  unknown: ReadonlyArray<string>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
