import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "./db";

// Lesson and glossary content is public and changes rarely, so it is cached
// for an hour and tagged so a future admin edit can call revalidateTag().
export const TAGS = { lessons: "lessons", glossary: "glossary", resources: "resources" } as const;

export async function getStats() {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.lessons, TAGS.glossary);
  const [lessons, terms, modules] = await Promise.all([
    db.lesson.count({ where: { published: true } }),
    db.glossaryTerm.count(),
    db.module.count(),
  ]);
  return { lessons, terms, modules };
}

export async function getModulesWithLessons() {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.lessons);
  return db.module.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      lessons: {
        where: { published: true },
        orderBy: { sortOrder: "asc" },
        select: { slug: true, titleEn: true, titleBn: true, difficulty: true, minutes: true },
      },
    },
  });
}

export async function getLesson(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.lessons, TAGS.glossary);
  return db.lesson.findFirst({
    where: { slug, published: true },
    include: {
      module: true,
      content: true,
      glossaryTerms: { orderBy: { sortOrder: "asc" }, include: { term: true } },
    },
  });
}

export const MAX_QUERY_LENGTH = 80;

export function normaliseQuery(raw: string | string[] | undefined): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return (value ?? "").trim().slice(0, MAX_QUERY_LENGTH);
}

export async function searchGlossary(query: string, category: string) {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.glossary);
  const q = normaliseQuery(query);
  const where = {
    AND: [
      category ? { category } : {},
      q
        ? {
            OR: [
              { term: { contains: q, mode: "insensitive" as const } },
              { definitionEn: { contains: q, mode: "insensitive" as const } },
              { definitionBn: { contains: q, mode: "insensitive" as const } },
              { aliases: { has: q } },
            ],
          }
        : {},
    ],
  };
  const terms = await db.glossaryTerm.findMany({ where, orderBy: { term: "asc" } });
  // Rank exact/prefix matches on the term first, so "API" lists "API" before "REST API".
  if (!q) return terms;
  const lower = q.toLowerCase();
  const rank = (t: { term: string }) =>
    t.term.toLowerCase() === lower ? 0 : t.term.toLowerCase().startsWith(lower) ? 1 : t.term.toLowerCase().includes(lower) ? 2 : 3;
  return terms.sort((a, b) => rank(a) - rank(b) || a.term.localeCompare(b.term));
}

export async function getGlossaryCategories() {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.glossary);
  const rows = await db.glossaryTerm.findMany({ distinct: ["category"], select: { category: true }, orderBy: { category: "asc" } });
  return rows.map((r) => r.category);
}

export async function getGlossaryTerm(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.glossary, TAGS.lessons);
  return db.glossaryTerm.findUnique({
    where: { slug },
    include: {
      lessons: { include: { lesson: { select: { slug: true, titleEn: true, titleBn: true, published: true } } } },
    },
  });
}

// ───────────── Phase B: resources ─────────────

export const RESOURCE_TYPES = [
  "OFFICIAL_DOCS", "YOUTUBE_VIDEO", "VIDEO_COURSE", "ARTICLE", "PDF", "INTERACTIVE_TUTORIAL",
  "PRACTICE_SITE", "GITHUB_REPO", "SAMPLE_PROJECT", "INFOGRAPHIC", "DIAGRAM", "CHECKLIST",
] as const;
export const RESOURCE_LANGUAGES = ["BN", "EN", "BN_EN"] as const;
export const DIFFICULTIES = ["BEGINNER", "INTERMEDIATE", "ADVANCED"] as const;

export type ResourceFilters = { q: string; category: string; type: string; language: string; difficulty: string };

function oneOf<T extends string>(value: string, allowed: readonly T[]): T | undefined {
  return (allowed as readonly string[]).includes(value) ? (value as T) : undefined;
}

/** Public library: only VERIFIED resources; official docs first, then title. */
export async function searchResources(f: ResourceFilters) {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.resources);
  const q = normaliseQuery(f.q);
  const type = oneOf(f.type, RESOURCE_TYPES);
  const language = oneOf(f.language, RESOURCE_LANGUAGES);
  const difficulty = oneOf(f.difficulty, DIFFICULTIES);
  return db.resource.findMany({
    where: {
      status: "VERIFIED",
      ...(f.category ? { category: { slug: f.category } } : {}),
      ...(type ? { type } : {}),
      ...(language ? { language } : {}),
      ...(difficulty ? { difficulty } : {}),
      ...(q
        ? {
            OR: [
              { title: { contains: q, mode: "insensitive" as const } },
              { descriptionEn: { contains: q, mode: "insensitive" as const } },
              { descriptionBn: { contains: q, mode: "insensitive" as const } },
              { topic: { contains: q, mode: "insensitive" as const } },
              { provider: { contains: q, mode: "insensitive" as const } },
            ],
          }
        : {}),
    },
    include: { category: true },
    orderBy: [{ isOfficial: "desc" }, { title: "asc" }],
  });
}

export async function getResourceCategories() {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.resources);
  const rows = await db.resourceCategory.findMany({
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { resources: { where: { status: "VERIFIED" } } } } },
  });
  return rows.map((c) => ({ slug: c.slug, nameEn: c.nameEn, nameBn: c.nameBn, count: c._count.resources }));
}

/** Verified resources attached to a lesson, grouped by section, plus related lessons that share glossary terms. */
export async function getLessonResources(lessonId: string) {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.resources, TAGS.lessons);
  const [links, shared] = await Promise.all([
    db.lessonResource.findMany({
      where: { lessonId, resource: { status: "VERIFIED" } },
      orderBy: [{ section: "asc" }, { sortOrder: "asc" }],
      include: { resource: { include: { category: true } } },
    }),
    db.lessonGlossaryTerm.findMany({
      where: { lessonId },
      select: { term: { select: { lessons: { where: { lessonId: { not: lessonId }, lesson: { published: true } }, select: { lesson: { select: { slug: true, titleEn: true, titleBn: true } } } } } } },
    }),
  ]);
  const related = new Map<string, { slug: string; titleEn: string; titleBn: string; shared: number }>();
  for (const s of shared)
    for (const { lesson } of s.term.lessons) {
      const prev = related.get(lesson.slug);
      related.set(lesson.slug, { ...lesson, shared: (prev?.shared ?? 0) + 1 });
    }
  return {
    links,
    relatedLessons: [...related.values()].sort((a, b) => b.shared - a.shared || a.titleEn.localeCompare(b.titleEn)).slice(0, 4),
  };
}
