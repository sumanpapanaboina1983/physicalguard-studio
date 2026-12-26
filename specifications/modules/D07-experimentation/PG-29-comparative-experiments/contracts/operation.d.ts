// Internal operation after identity resolution. Keep probe inputs separate.
export type Finding = Readonly<{
  id: string
  outcome: string
  sourceRefs: ReadonlyArray<string>
}>
export type Reason = Readonly<{
  code: string
  subject: string
  message: string
}>
export type Suite = Readonly<{
  id: string
  snapshot: string
  complete: boolean
  results: ReadonlyArray<Finding>
}>
export type Input = Readonly<{
  snapshotRefs: ReadonlyArray<string>
  coverage: ReadonlyArray<Suite>
  goals: ReadonlyArray<string>
}>
export type Result = Readonly<{
  eligibleSet: ReadonlyArray<string>
  reasons: ReadonlyArray<Reason>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
