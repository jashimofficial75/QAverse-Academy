import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../src/generated/prisma/client";
import { glossary } from "./glossary";
import { lessons, moduleSeed } from "./lessons";
import { categories, resources } from "./resources";
import { validateExternalUrl } from "../../src/lib/url-safety";

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

export const slugify = (s: string) =>
  s.toLowerCase().replace(/\//g, "-").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function main() {
  // Languages
  await db.learningLanguage.upsert({ where: { code: "BN" }, update: {}, create: { code: "BN", nativeName: "বাংলা", englishName: "Bangla", isDefault: true } });
  await db.learningLanguage.upsert({ where: { code: "EN" }, update: {}, create: { code: "EN", nativeName: "English", englishName: "English" } });
  await db.learningLanguage.upsert({ where: { code: "BN_EN" }, update: {}, create: { code: "BN_EN", nativeName: "বাংলা + English", englishName: "Bangla + English" } });

  // Glossary (upsert keeps it idempotent)
  const termIds = new Map<string, string>();
  for (const g of glossary) {
    const data = {
      slug: slugify(g.term),
      definitionEn: g.en,
      definitionBn: g.bn,
      exampleEn: g.exEn ?? null,
      exampleBn: g.exBn ?? null,
      category: g.category,
      aliases: g.aliases ?? [],
    };
    const row = await db.glossaryTerm.upsert({ where: { term: g.term }, update: data, create: { term: g.term, ...data } });
    termIds.set(g.term, row.id);
  }

  // Module + lessons
  const mod = await db.module.upsert({ where: { slug: moduleSeed.slug }, update: moduleSeed, create: moduleSeed });

  for (const [i, l] of lessons.entries()) {
    const lessonData = {
      moduleId: mod.id,
      titleEn: l.titleEn,
      titleBn: l.titleBn,
      difficulty: l.difficulty,
      minutes: l.minutes,
      sortOrder: i,
    };
    const lesson = await db.lesson.upsert({ where: { slug: l.slug }, update: lessonData, create: { slug: l.slug, ...lessonData } });

    const content = {
      definitionEn: l.definitionEn,
      explanationBn: l.explanationBn,
      explanationEn: l.explanationEn,
      practicalExampleBn: l.practicalExampleBn,
      industryUseCase: l.industryUseCase,
      commonMistakes: l.commonMistakes,
      interviewQuestions: l.interviewQuestions,
      practicalAssignment: l.practicalAssignment,
      summary: l.summary,
      seoDescription: l.seoDescription,
    };
    await db.lessonContent.upsert({ where: { lessonId: lesson.id }, update: content, create: { lessonId: lesson.id, ...content } });

    await db.lessonGlossaryTerm.deleteMany({ where: { lessonId: lesson.id } });
    for (const [order, term] of l.terms.entries()) {
      const termId = termIds.get(term);
      if (!termId) throw new Error(`Lesson "${l.slug}" links unknown glossary term "${term}"`);
      await db.lessonGlossaryTerm.create({ data: { lessonId: lesson.id, termId, sortOrder: order } });
    }
  }

  // Resource library
  const categoryIds = new Map<string, string>();
  for (const [i, c] of categories.entries()) {
    const row = await db.resourceCategory.upsert({ where: { slug: c.slug }, update: { ...c, sortOrder: i }, create: { ...c, sortOrder: i } });
    categoryIds.set(c.slug, row.id);
  }
  const lessonIds = new Map((await db.lesson.findMany({ select: { id: true, slug: true } })).map((l) => [l.slug, l.id]));

  for (const r of resources) {
    const check = validateExternalUrl(r.url);
    if (!check.ok) throw new Error(`Resource "${r.slug}" has an invalid URL: ${check.reason}`);
    const categoryId = categoryIds.get(r.category);
    if (!categoryId) throw new Error(`Resource "${r.slug}" has unknown category "${r.category}"`);
    const verifiedAt = new Date(r.verifiedAt);
    const data = {
      title: r.title,
      descriptionEn: r.description.en,
      descriptionBn: r.description.bn,
      categoryId,
      topic: r.topic,
      type: r.type,
      language: r.language,
      difficulty: r.difficulty,
      provider: r.provider,
      isThirdParty: true,
      isOfficial: r.isOfficial,
      originalUrl: check.url.toString(),
      estimatedMinutes: r.minutes ?? null,
      pricing: (r.pricing?.status ?? "UNKNOWN") as "UNKNOWN" | "FREE" | "FREEMIUM" | "PAID",
      pricingVerifiedAt: r.pricing ? verifiedAt : null,
      pricingEvidence: r.pricing?.evidence ?? null,
      status: "VERIFIED" as const,
      lastVerifiedAt: verifiedAt,
    };
    const row = await db.resource.upsert({ where: { slug: r.slug }, update: data, create: { slug: r.slug, ...data } });

    const already = await db.resourceVerification.findFirst({ where: { resourceId: row.id, method: "seed-fetch", checkedAt: verifiedAt } });
    if (!already)
      await db.resourceVerification.create({
        data: { resourceId: row.id, status: "VERIFIED", method: "seed-fetch", note: r.verifyNote, finalUrl: row.originalUrl, checkedAt: verifiedAt },
      });

    await db.lessonResource.deleteMany({ where: { resourceId: row.id } });
    for (const [order, link] of (r.lessons ?? []).entries()) {
      const lessonId = lessonIds.get(link.slug);
      if (!lessonId) throw new Error(`Resource "${r.slug}" links unknown lesson "${link.slug}"`);
      await db.lessonResource.create({ data: { lessonId, resourceId: row.id, section: link.section, sortOrder: order } });
    }
  }

  console.log(`Seeded ${glossary.length} glossary terms, ${lessons.length} lessons, ${categories.length} resource categories and ${resources.length} resources.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
