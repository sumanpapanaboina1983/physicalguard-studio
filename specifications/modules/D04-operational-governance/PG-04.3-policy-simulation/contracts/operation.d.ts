// Internal operation after identity resolution. Keep probe inputs separate.
export type Intent = Readonly<{
  id: string
  action: string
  subject: string
  target: string
  observationRef: string
}>
export type Reason = Readonly<{
  code: string
  subject: string
  message: string
}>
export type Input = Readonly<{
  draft: string
  request: Intent
  assumedAuthorization: boolean
}>
export type Result = Readonly<{
  ruleTrace: ReadonlyArray<Reason>
  verdict: string
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
