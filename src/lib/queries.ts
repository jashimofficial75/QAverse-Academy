import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "./db";

// Lesson and glossary content is public and changes rarely, so it is cached
// for an hour and tagged so a future admin edit can call revalidateTag().
export const TAGS = { lessons: "lessons", glossary: "glossary" } as const;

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
