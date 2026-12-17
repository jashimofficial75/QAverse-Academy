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

import { categories, resources } from "../../prisma/seed/resources";
import { validateExternalUrl } from "@/lib/url-safety";

describe("resource seed integrity", () => {
  const catSlugs = new Set(categories.map((c) => c.slug));
  const lessonSlugs = new Set(lessons.map((l) => l.slug));

  it("has all 18 required categories", () => {
    expect(categories).toHaveLength(18);
    expect(catSlugs.size).toBe(18);
  });

  it("every resource has a valid https URL, known category and full bilingual description", () => {
    const urls = new Set<string>();
    for (const r of resources) {
      expect(validateExternalUrl(r.url).ok, r.slug).toBe(true);
      expect(catSlugs.has(r.category), r.slug).toBe(true);
      expect(r.description.en.trim() && r.description.bn.trim(), r.slug).toBeTruthy();
      expect(/[\u0980-\u09FF]/.test(r.description.bn), r.slug).toBe(true);
      expect(urls.has(r.url), `duplicate ${r.url}`).toBe(false);
      urls.add(r.url);
    }
  });

  it("every resource records when it was verified, and it is not in the future", () => {
    for (const r of resources) {
      const d = new Date(r.verifiedAt);
      expect(Number.isNaN(d.getTime()), r.slug).toBe(false);
      expect(d.getTime(), r.slug).toBeLessThanOrEqual(Date.now());
      expect(r.verifyNote.length, r.slug).toBeGreaterThan(0);
    }
  });

  it("pricing is only claimed with evidence", () => {
    for (const r of resources) if (r.pricing) expect(r.pricing.evidence.length, r.slug).toBeGreaterThan(10);
  });

  it("no YouTube links are seeded in Phase B", () => {
    for (const r of resources) expect(r.url).not.toMatch(/youtube\.com|youtu\.be/);
  });

  it("lesson links point at real lessons", () => {
    for (const r of resources) for (const l of r.lessons ?? []) expect(lessonSlugs.has(l.slug), `${r.slug} -> ${l.slug}`).toBe(true);
  });
});
