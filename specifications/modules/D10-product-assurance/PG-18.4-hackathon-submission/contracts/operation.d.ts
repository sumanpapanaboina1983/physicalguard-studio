// Internal operation after identity resolution. Keep probe inputs separate.
export type Reason = Readonly<{
  code: string
  subject: string
  message: string
}>
export type Input = Readonly<{
  category: string
  links: ReadonlyArray<string>
  wordCount: number
  duration: number
  rights: boolean
  disclosure: boolean
}>
export type Result = Readonly<{
  readiness: string
  blockers: ReadonlyArray<Reason>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
