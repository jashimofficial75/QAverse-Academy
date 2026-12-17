import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/PageSkeleton";
import { isLocale, other } from "@/lib/locale";
import { getDictionary } from "@/lib/dictionary";
import { getLesson } from "@/lib/queries";
import { asAssignment, asBilingual, asMistakes, asQuestions } from "@/lib/content-types";
import { RichText } from "@/components/RichText";
import { BilingualBlock, LessonSection } from "@/components/LessonSection";
import { LessonResources } from "@/components/LessonResources";

export async function generateMetadata({ params }: PageProps<"/[lang]/lessons/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const lesson = await getLesson(slug);
  if (!lesson) return {};
  const seo = asBilingual(lesson.content?.seoDescription);
  return {
    title: lang === "bn" ? lesson.titleBn : lesson.titleEn,
    description: seo ? seo[lang] : undefined,
    alternates: { languages: { bn: `/bn/lessons/${slug}`, en: `/en/lessons/${slug}` } },
  };
}

async function LessonBody({ params }: PageProps<"/[lang]/lessons/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const lesson = await getLesson(slug);
  if (!lesson) notFound();

  const t = getDictionary(lang);
  const alt = other(lang);
  const c = lesson.content;
  const title = lang === "bn" ? lesson.titleBn : lesson.titleEn;

  const header = (
    <header className="mb-8">
      <Link href={`/${lang}/lessons`} className="text-sm font-medium text-brand hover:underline">← {t.lesson.backToLessons}</Link>
      <p className="mt-4 text-sm text-muted">
        {t.lesson.module}: {lang === "bn" ? lesson.module.titleBn : lesson.module.titleEn}
      </p>
      <h1 className="mt-1 text-3xl font-bold sm:text-4xl">{title}</h1>
      {lang === "bn" && lesson.titleBn !== lesson.titleEn && <p lang="en" className="mt-1 text-lg text-muted">{lesson.titleEn}</p>}
    </header>
  );

  if (!c) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        {header}
        <p role="status" className="rounded-xl border border-accent/40 bg-accent-soft p-6">{t.lesson.contentMissing}</p>
      </div>
    );
  }

  const useCase = asBilingual(c.industryUseCase);
  const mistakes = asMistakes(c.commonMistakes);
  const questions = asQuestions(c.interviewQuestions);
  const assignment = asAssignment(c.practicalAssignment);
  const summary = asBilingual(c.summary);
  const s = t.sections;
  const toc = [
    ["definition", s.definitionEn],
    ["bangla", s.explanationBn],
    ["explanation", s.explanationEn],
    ["example", s.practicalExampleBn],
    ["use-case", s.industryUseCase],
    ["terminology", s.terminology],
    ["mistakes", s.commonMistakes],
    ["interview", s.interviewQuestions],
    ["assignment", s.practicalAssignment],
    ["summary", s.summary],
    ["keep-learning", t.lessonResources.title],
  ] as const;

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 lg:grid-cols-[1fr_15rem]">
      <article>
        {header}
        <div className="space-y-5">
          <LessonSection id="definition" index={1} title={s.definitionEn}>
            <RichText text={c.definitionEn} lang="en" />
          </LessonSection>

          <LessonSection id="bangla" index={2} title={s.explanationBn} tone="bangla">
            <RichText text={c.explanationBn} lang="bn" />
          </LessonSection>

          <LessonSection id="explanation" index={3} title={s.explanationEn}>
            <RichText text={c.explanationEn} lang="en" />
          </LessonSection>

          <LessonSection id="example" index={4} title={s.practicalExampleBn} tone="bangla">
            <RichText text={c.practicalExampleBn} lang="bn" />
          </LessonSection>

          <LessonSection id="use-case" index={5} title={s.industryUseCase}>
            {useCase ? (
              <BilingualBlock primary={useCase[lang]} secondary={useCase[alt]} primaryLang={lang} secondaryLang={alt} toggleLabel={t.lesson.showOther} />
            ) : null}
          </LessonSection>

          <LessonSection id="terminology" index={6} title={s.terminology}>
            {lesson.glossaryTerms.length === 0 ? (
              <p className="text-muted">{t.lesson.noTerms}</p>
            ) : (
              <dl className="divide-y divide-line">
                {lesson.glossaryTerms.map(({ term }) => (
                  <div key={term.id} className="py-3 first:pt-0 last:pb-0">
                    <dt className="font-semibold" lang="en">
                      <Link href={`/${lang}/glossary/${term.slug}`} className="text-brand hover:underline">{term.term}</Link>
                    </dt>
                    <dd className="mt-1" lang={lang}>{lang === "bn" ? term.definitionBn : term.definitionEn}</dd>
                  </div>
                ))}
              </dl>
            )}
          </LessonSection>

          <LessonSection id="mistakes" index={7} title={s.commonMistakes} tone="accent">
            <ul className="space-y-3">
              {mistakes.map((m, i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden className="mt-1 text-accent">✕</span>
                  <BilingualBlock primary={m[lang]} secondary={m[alt]} primaryLang={lang} secondaryLang={alt} toggleLabel={t.lesson.showOther} />
                </li>
              ))}
            </ul>
          </LessonSection>

          <LessonSection id="interview" index={8} title={s.interviewQuestions}>
            <ol className="space-y-3">
              {questions.map((q, i) => (
                <li key={i} className="rounded-lg border border-line p-4">
                  <p className="font-semibold" lang="en">Q{i + 1}. {q.qEn}</p>
                  <p className="mt-1 text-muted" lang="bn">{q.qBn}</p>
                  <details className="mt-2">
                    <summary className="cursor-pointer font-medium text-brand">{t.lesson.answer}</summary>
                    <p className="mt-2" lang={lang}>{lang === "bn" ? q.aBn : q.aEn}</p>
                    <p className="mt-2 text-sm text-muted" lang={alt}>{lang === "bn" ? q.aEn : q.aBn}</p>
                  </details>
                </li>
              ))}
            </ol>
          </LessonSection>

          <LessonSection id="assignment" index={9} title={s.practicalAssignment} tone="bangla">
            {assignment && (
              <div>
                <BilingualBlock primary={assignment[lang]} secondary={assignment[alt]} primaryLang={lang} secondaryLang={alt} toggleLabel={t.lesson.showOther} />
                {assignment.steps.length > 0 && (
                  <>
                    <h3 className="mt-4 font-semibold">{t.lesson.steps}</h3>
                    <ol className="mt-2 list-decimal space-y-1 pl-6">
                      {assignment.steps.map((st, i) => (
                        <li key={i} lang={lang}>{st[lang]}</li>
                      ))}
                    </ol>
                  </>
                )}
              </div>
            )}
          </LessonSection>

          <LessonSection id="summary" index={10} title={s.summary}>
            {summary && (
              <BilingualBlock primary={summary[lang]} secondary={summary[alt]} primaryLang={lang} secondaryLang={alt} toggleLabel={t.lesson.showOther} />
            )}
          </LessonSection>

          <LessonResources lessonId={lesson.id} locale={lang} />
        </div>
      </article>

      <aside className="hidden lg:block">
        <nav aria-label={t.lesson.onThisPage} className="sticky top-24">
          <p className="text-sm font-semibold">{t.lesson.onThisPage}</p>
          <ol className="mt-3 space-y-1.5 text-sm">
            {toc.map(([id, label], i) => (
              <li key={id}>
                <a href={`#${id}`} className="flex gap-2 text-muted hover:text-brand">
                  <span className="font-mono text-accent">{i < 10 ? String(i + 1).padStart(2, "0") : "→"}</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </aside>
    </div>
  );
}

export default function LessonPage(props: PageProps<"/[lang]/lessons/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <LessonBody {...props} />
    </Suspense>
  );
}
