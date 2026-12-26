// Internal operation after identity resolution. Keep probe inputs separate.
export type Event = Readonly<{
  id: string
  kind: string
  subject: string
  seq: number
  timeMs: number
  sourceRef: string
}>
export type Intent = Readonly<{
  id: string
  action: string
  subject: string
  target: string
  observationRef: string
}>
export type Input = Readonly<{
  runId: string
  simulationScope: string
  proposal: Intent
}>
export type Result = Readonly<{
  wouldVerdict: string
  observedEffect: ReadonlyArray<Event>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
