// Internal operation after identity resolution. Keep probe inputs separate.
export type Finding = Readonly<{
  id: string
  outcome: string
  sourceRefs: ReadonlyArray<string>
}>
export type Input = Readonly<{
  scopeA: string
  scopeB: string
  role: string
  recordId: string
}>
export type Result = Readonly<{
  findings: ReadonlyArray<Finding>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
