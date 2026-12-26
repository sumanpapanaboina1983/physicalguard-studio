export type Probe = { scene: "free-slide" | "stop-contact"; ticks: number; stepMs: 20 };
export type Sample = { timeMs: number; xM: number; contact: boolean };
export interface Simulator {
  run(input: Probe): Promise<{ engine: string; trace: Sample[] }>;
}
