import { describe, expect, it } from "vitest";
import { asAssignment, asBilingual, asMistakes, asQuestions } from "@/lib/content-types";
import { glossary } from "../../prisma/seed/glossary";
import { lessons } from "../../prisma/seed/lessons";

describe("Json content parsers never throw on bad data", () => {
  it("asBilingual", () => {
    expect(asBilingual({ en: "a", bn: "b" })).toEqual({ en: "a", bn: "b" });
    expect(asBilingual({ en: "a" })).toBeNull();
    expect(asBilingual(null)).toBeNull();
    expect(asBilingual("x")).toBeNull();
  });
  it("asMistakes drops malformed items", () => {
    expect(asMistakes([{ en: "a", bn: "b" }, { en: 1 }, null])).toHaveLength(1);
    expect(asMistakes({})).toEqual([]);
  });
  it("asQuestions requires all four fields", () => {
    expect(asQuestions([{ qEn: "a", qBn: "b", aEn: "c", aBn: "d" }, { qEn: "a" }])).toHaveLength(1);
  });
  it("asAssignment tolerates missing steps", () => {
    expect(asAssignment({ en: "a", bn: "b" })).toEqual({ en: "a", bn: "b", steps: [] });
  });
});

describe("seed content integrity", () => {
  const terms = new Set(glossary.map((g) => g.term));

  it("glossary terms are unique and fully bilingual", () => {
    expect(terms.size).toBe(glossary.length);
    for (const g of glossary) {
      expect(g.en.trim(), g.term).not.toBe("");
      expect(g.bn.trim(), g.term).not.toBe("");
      expect(/[ঀ-৿]/.test(g.bn), `${g.term} Bangla text`).toBe(true);
      expect(Boolean(g.exEn) === Boolean(g.exBn), `${g.term} example pair`).toBe(true);
    }
  });

  it("every lesson has all 10 parts filled in both languages", () => {
    for (const l of lessons) {
      for (const k of ["definitionEn", "explanationBn", "explanationEn", "practicalExampleBn"] as const)
        expect(l[k].trim(), `${l.slug}.${k}`).not.toBe("");
      for (const b of [l.industryUseCase, l.summary, l.practicalAssignment, ...l.commonMistakes])
        expect(b.en.trim() && b.bn.trim(), l.slug).toBeTruthy();
      expect(l.terms.length).toBeGreaterThan(0);
      expect(l.commonMistakes.length).toBeGreaterThan(0);
      expect(l.interviewQuestions.length).toBeGreaterThan(0);
      expect(l.practicalAssignment.steps.length).toBeGreaterThan(0);
    }
  });

  it("Bangla sections are actually written in Bangla", () => {
    for (const l of lessons) {
      expect(/[ঀ-৿]/.test(l.explanationBn), l.slug).toBe(true);
      expect(/[ঀ-৿]/.test(l.practicalExampleBn), l.slug).toBe(true);
    }
  });

  it("lessons only link glossary terms that exist", () => {
    for (const l of lessons) for (const t of l.terms) expect(terms.has(t), `${l.slug} -> ${t}`).toBe(true);
  });

  it("lesson slugs are unique and URL-safe", () => {
    const slugs = lessons.map((l) => l.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9-]+$/);
  });
});
