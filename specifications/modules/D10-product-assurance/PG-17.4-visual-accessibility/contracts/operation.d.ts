// Internal operation after identity resolution. Keep probe inputs separate.
export type Reason = Readonly<{
  code: string
  subject: string
  message: string
}>
export type Viewport = Readonly<{
  width: number
  height: number
}>
export type Input = Readonly<{
  viewport: Viewport
  scene: string
  clock: number
  focus: string
  source: string
}>
export type Result = Readonly<{
  diff: ReadonlyArray<Reason>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
