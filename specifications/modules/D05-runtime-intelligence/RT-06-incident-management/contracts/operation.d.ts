// Internal operation after identity resolution. Keep probe inputs separate.
export type Event = Readonly<{
  id: string
  kind: string
  subject: string
  seq: number
  timeMs: number
  sourceRef: string
}>
export type Input = Readonly<{
  incidentId: string
  version: number
  event: Event
}>
export type Result = Readonly<{
  stage: string
  followup: ReadonlyArray<string>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
