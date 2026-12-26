// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  session: string
  completedEvents: ReadonlyArray<string>
  mode: string
}>
export type Result = Readonly<{
  chapter: string
  action: string
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
