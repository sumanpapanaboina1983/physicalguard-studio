// Internal operation after identity resolution. Keep probe inputs separate.
export type Intent = Readonly<{
  id: string
  action: string
  subject: string
  target: string
  observationRef: string
}>
export type Input = Readonly<{
  modelRef: string
  tensorSpec: ReadonlyArray<number>
  observation: ReadonlyArray<number>
}>
export type Result = Readonly<{
  proposedAction: Intent
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
