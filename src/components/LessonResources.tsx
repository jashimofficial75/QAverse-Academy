import Link from "next/link";
import type { Locale } from "@/lib/locale";
import { getDictionary } from "@/lib/dictionary";
import { getLessonResources } from "@/lib/queries";
import { ResourceCard } from "./ResourceCard";

// The 10 automatic resource sections, in the required order.
const ORDER = [
  "LEARN_BANGLA", "LEARN_ENGLISH", "VISUAL_EXPLANATION", "WATCH_VIDEO", "OFFICIAL_DOCS",
  "READ_MORE", "PRACTICE_SITE", "HANDS_ON", "ASSESSMENT", "RELATED_TOPICS",
] as const;
type Section = (typeof ORDER)[number];

/** Links into this lesson's own content, so a section is never empty when the lesson itself covers it. */
const INTERNAL: Partial<Record<Section, { anchor: string; key: "jumpBangla" | "jumpEnglish" | "jumpHandsOn" | "jumpAssessment" }>> = {
  LEARN_BANGLA: { anchor: "bangla", key: "jumpBangla" },
  LEARN_ENGLISH: { anchor: "definition", key: "jumpEnglish" },
  HANDS_ON: { anchor: "assignment", key: "jumpHandsOn" },
  ASSESSMENT: { anchor: "interview", key: "jumpAssessment" },
};

export async function LessonResources({ lessonId, locale }: { lessonId: string; locale: Locale }) {
  const t = getDictionary(locale);
  const lr = t.lessonResources;
  const { links, relatedLessons } = await getLessonResources(lessonId);

  const sections = ORDER.map((key) => {
    const resources = links.filter((l) => l.section === key).map((l) => l.resource);
    const internal = INTERNAL[key];
    const related = key === "RELATED_TOPICS" ? relatedLessons : [];
    return { key, resources, internal, related };
  }).filter((s) => s.resources.length > 0 || s.internal || s.related.length > 0); // only relevant sections are shown

  return (
    <section id="keep-learning" aria-labelledby="keep-learning-title" className="scroll-mt-24 rounded-xl border border-line bg-card p-5 sm:p-6">
      <h2 id="keep-learning-title" className="text-xl font-semibold">{lr.title}</h2>
      <div className="mt-4 space-y-6">
        {sections.map((s) => (
          <div key={s.key} data-testid={`resources-${s.key}`}>
            <h3 className="font-semibold">{lr[s.key]}</h3>
            {s.internal && (
              <p className="mt-1 text-sm">
                <a href={`#${s.internal.anchor}`} className="text-brand hover:underline">↑ {lr[s.internal.key]}</a>
              </p>
            )}
            {s.related.length > 0 && (
              <ul className="mt-2 flex flex-wrap gap-2">
                {s.related.map((l) => (
                  <li key={l.slug}>
                    <Link href={`/${locale}/lessons/${l.slug}`} className="inline-block rounded-full border border-line px-3 py-1 text-sm hover:bg-line/40">
                      {lr.relatedLesson}: {locale === "bn" ? l.titleBn : l.titleEn}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {s.resources.length > 0 && (
              <ul className="mt-2 grid gap-3 md:grid-cols-2">
                {s.resources.map((r) => <li key={r.slug}><ResourceCard r={r} locale={locale} compact /></li>)}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
