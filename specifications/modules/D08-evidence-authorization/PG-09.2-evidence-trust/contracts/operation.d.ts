// Internal operation after identity resolution. Keep probe inputs separate.
export type Reason = Readonly<{
  code: string
  subject: string
  message: string
}>
export type Input = Readonly<{
  evidenceRef: string
  scope: string
  requirements: ReadonlyArray<string>
  clock: string
}>
export type Result = Readonly<{
  dimensions: ReadonlyArray<Reason>
  sufficient: boolean
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
