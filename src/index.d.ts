export interface Input {
  itemId: string;
  candidateId: string;
  requiredUnit: string;
  candidateUnit: string;
  now: number;
  observedAt: number;
  maxAge: number;
  sourceDigest: string;
}
export type Preview = { ok: true; mode: 'preview'; result: Readonly<Record<string, unknown>> } | { ok: false; mode: 'preview'; reason: string };
export function preview(input: Input): Preview;
