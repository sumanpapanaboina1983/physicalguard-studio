// Internal operation after identity resolution. Keep probe inputs separate.
export type Change = Readonly<{
  path: string
  before: string
  after: string
}>
export type Edge = Readonly<{
  from: string
  to: string
  kind: string
}>
export type Input = Readonly<{
  diff: ReadonlyArray<Change>
  graphVersion: string
  scope: string
}>
export type Result = Readonly<{
  affected: ReadonlyArray<string>
  unknown: ReadonlyArray<string>
  paths: ReadonlyArray<Edge>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
