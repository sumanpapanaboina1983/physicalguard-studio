export interface Advisor {
  explain(reason: string, scope: string): Promise<{ source: "template" | "model"; text: string }>;
}
