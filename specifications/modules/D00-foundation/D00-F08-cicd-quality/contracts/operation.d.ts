// Internal operation after identity resolution. Keep probe inputs separate.
export type Finding = Readonly<{
  id: string
  outcome: string
  sourceRefs: ReadonlyArray<string>
}>
export type Suite = Readonly<{
  id: string
  snapshot: string
  complete: boolean
  results: ReadonlyArray<Finding>
}>
export type Input = Readonly<{
  commit: string
  lockHash: string
  suites: ReadonlyArray<Suite>
}>
export type Result = Readonly<{
  report: ReadonlyArray<Suite>
  allowed: boolean
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
