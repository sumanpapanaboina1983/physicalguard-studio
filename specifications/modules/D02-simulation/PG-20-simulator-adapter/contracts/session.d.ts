// Test-scene runtime API. operation.d.ts describes the normalized open receipt.
import type { Source } from './operation'
export type SceneSpec = Readonly<{
  runId: string
  snapshotId: string
  snapshotDigest: string
  scene: 'free-slide' | 'stop-contact'
  seed: number
  stepMs: 20
  maxSteps: 100
}>
export type Frame = Readonly<{
  runId: string
  generation: number
  seq: number
  simTimeMs: number
  xM: number
  velocityMps: number
  events: readonly {type: 'contact-start' | 'contact-end', pair: readonly [string,string]}[]
}>
export interface Session {
  readonly source: Source
  observe(): Promise<Frame>
  advance(action: {kind: 'coast'}): Promise<Frame>
  reset(): Promise<Frame>
  dispose(): Promise<void>
}
export interface SimulatorPort {
  open(input: SceneSpec, signal: AbortSignal): Promise<Session>
}
