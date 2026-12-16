import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../src/generated/prisma/client";
import { glossary } from "./glossary";
import { lessons, moduleSeed } from "./lessons";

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

  console.log(`Seeded ${glossary.length} glossary terms and ${lessons.length} lessons.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
