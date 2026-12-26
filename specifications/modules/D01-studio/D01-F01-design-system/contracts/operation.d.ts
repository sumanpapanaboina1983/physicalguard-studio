// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  status: string
  series: string
  density: string
}>
export type Result = Readonly<{
  label: string
  icon: string
  colors: ReadonlyArray<string>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
