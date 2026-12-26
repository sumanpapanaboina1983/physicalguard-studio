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
  frozenInputs: string
  labels: ReadonlyArray<string>
  full: Suite
  targeted: Suite
}>
export type Result = Readonly<{
  misses: ReadonlyArray<string>
  agreement: boolean
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
