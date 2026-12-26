// Internal operation after identity resolution. Keep probe inputs separate.
export type Event = Readonly<{
  id: string
  kind: string
  subject: string
  seq: number
  timeMs: number
  sourceRef: string
}>
export type Finding = Readonly<{
  id: string
  outcome: string
  sourceRefs: ReadonlyArray<string>
}>
export type Input = Readonly<{
  expectedPredicates: ReadonlyArray<string>
  events: ReadonlyArray<Event>
  terminal: string
}>
export type Result = Readonly<{
  observations: ReadonlyArray<Finding>
  verdict: string
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
