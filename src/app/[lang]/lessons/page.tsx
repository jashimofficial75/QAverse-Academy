import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/locale";
import { formatNumber, getDictionary } from "@/lib/dictionary";
import { getModulesWithLessons } from "@/lib/queries";

export async function generateMetadata({ params }: PageProps<"/[lang]/lessons">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: t.lessons.title,
    description: t.lessons.intro,
    alternates: { languages: { bn: "/bn/lessons", en: "/en/lessons" } },
  };
}

export default async function LessonsPage({ params }: PageProps<"/[lang]/lessons">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const modules = await getModulesWithLessons();
  const hasLessons = modules.some((m) => m.lessons.length > 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold">{t.lessons.title}</h1>
      <p className="mt-2 text-muted">{t.lessons.intro}</p>

      {!hasLessons && <p className="mt-8 rounded-lg bg-card p-6 text-muted">{t.lessons.empty}</p>}

      {modules.filter((m) => m.lessons.length > 0).map((m, mi) => (
        <section key={m.id} className="mt-10" aria-labelledby={`module-${m.slug}`}>
          <p className="font-mono text-sm text-accent">{t.lesson.module} {formatNumber(mi + 1, lang)}</p>
          <h2 id={`module-${m.slug}`} className="text-2xl font-semibold">{lang === "bn" ? m.titleBn : m.titleEn}</h2>
          <p className="mt-1 max-w-3xl text-muted">{lang === "bn" ? m.summaryBn : m.summaryEn}</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {m.lessons.map((l, li) => (
              <li key={l.slug}>
                <Link
                  href={`/${lang}/lessons/${l.slug}`}
                  className="flex h-full flex-col rounded-xl border border-line bg-card p-5 transition-shadow hover:shadow-md"
                >
                  <span className="font-mono text-xs text-muted">{formatNumber(mi + 1, lang)}.{formatNumber(li + 1, lang)}</span>
                  <span className="mt-1 text-lg font-semibold">{lang === "bn" ? l.titleBn : l.titleEn}</span>
                  {lang === "bn" && l.titleBn !== l.titleEn && <span lang="en" className="text-sm text-muted">{l.titleEn}</span>}
                  <span className="mt-auto flex gap-3 pt-4 text-sm text-muted">
                    <span>{t.difficulty[l.difficulty]}</span>
                    <span aria-hidden>·</span>
                    <span>{formatNumber(l.minutes, lang)} {t.lessons.minutes}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
