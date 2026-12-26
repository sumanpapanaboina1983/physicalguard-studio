// Internal operation after identity resolution. Keep probe inputs separate.
export type Reason = Readonly<{
  code: string
  subject: string
  message: string
}>
export type Rule = Readonly<{
  id: string
  effect: string
  action: string
  asset: string
  site: string
  controls: ReadonlyArray<string>
}>
export type Input = Readonly<{
  ruleSet: ReadonlyArray<Rule>
  principal: string
  action: string
  asset: string
  scope: string
  controls: ReadonlyArray<string>
}>
export type Result = Readonly<{
  verdict: string
  reasons: ReadonlyArray<Reason>
  matched: ReadonlyArray<string>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
