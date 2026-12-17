import type { Bilingual } from "./locale";

export type Mistake = Bilingual;
export type InterviewQuestion = { qEn: string; qBn: string; aEn: string; aBn: string };
export type Assignment = Bilingual & { steps: Bilingual[] };

function isBilingual(v: unknown): v is Bilingual {
  return !!v && typeof v === "object" && typeof (v as Bilingual).en === "string" && typeof (v as Bilingual).bn === "string";
}

/** Json columns are untyped at runtime; parse defensively so bad data never crashes a page. */
export function asBilingual(v: unknown): Bilingual | null {
  return isBilingual(v) ? v : null;
}
export function asMistakes(v: unknown): Mistake[] {
  return Array.isArray(v) ? v.filter(isBilingual) : [];
}
export function asQuestions(v: unknown): InterviewQuestion[] {
  return Array.isArray(v)
    ? v.filter((q): q is InterviewQuestion => !!q && ["qEn", "qBn", "aEn", "aBn"].every((k) => typeof (q as Record<string, unknown>)[k] === "string"))
    : [];
}
export function asAssignment(v: unknown): Assignment | null {
  if (!isBilingual(v)) return null;
  const steps = (v as { steps?: unknown }).steps;
  return { en: v.en, bn: v.bn, steps: Array.isArray(steps) ? steps.filter(isBilingual) : [] };
}
