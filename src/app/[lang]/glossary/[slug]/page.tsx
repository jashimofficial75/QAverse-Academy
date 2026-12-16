import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/PageSkeleton";
import { isLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/dictionary";
import { getGlossaryTerm } from "@/lib/queries";

export async function generateMetadata({ params }: PageProps<"/[lang]/glossary/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const term = await getGlossaryTerm(slug);
  if (!term) return {};
  return {
    title: term.term,
    description: lang === "bn" ? term.definitionBn : term.definitionEn,
    alternates: { languages: { bn: `/bn/glossary/${slug}`, en: `/en/glossary/${slug}` } },
  };
}

async function TermBody({ params }: PageProps<"/[lang]/glossary/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const term = await getGlossaryTerm(slug);
  if (!term) notFound();
  const t = getDictionary(lang);
  const lessons = term.lessons.map((l) => l.lesson).filter((l) => l.published);

  // English first on /en, Bangla first on /bn
  const blocks = [
    { lang: "en", label: "English", def: term.definitionEn, ex: term.exampleEn },
    { lang: "bn", label: "বাংলা", def: term.definitionBn, ex: term.exampleBn },
  ];
  if (lang === "bn") blocks.reverse();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link href={`/${lang}/glossary`} className="text-sm font-medium text-brand hover:underline">← {t.glossary.back}</Link>
      <p className="mt-6 text-sm text-muted">{term.category}</p>
      <h1 className="text-3xl font-bold" lang="en">{term.term}</h1>
      {term.aliases.length > 0 && (
        <p className="mt-1 text-sm text-muted">
          {t.glossary.aliases}: <span lang="en">{term.aliases.join(", ")}</span>
        </p>
      )}

      <div className="mt-6 space-y-4">
        {blocks.map((b) => (
          <section key={b.lang} lang={b.lang} className={`rounded-xl border p-5 ${b.lang === "bn" ? "border-brand/20 bg-bn-soft" : "border-line bg-card"}`}>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">{b.label}</h2>
            <p className="mt-2 text-lg">{b.def}</p>
            {b.ex && (
              <p className="mt-3 text-sm">
                <span className="font-semibold">{b.lang === "bn" ? "উদাহরণ" : "Example"}: </span>
                {b.ex}
              </p>
            )}
          </section>
        ))}
      </div>

      {lessons.length > 0 && (
        <section className="mt-8">
          <h2 className="font-semibold">{t.glossary.usedIn}</h2>
          <ul className="mt-2 space-y-1">
            {lessons.map((l) => (
              <li key={l.slug}>
                <Link href={`/${lang}/lessons/${l.slug}`} className="text-brand hover:underline">
                  {lang === "bn" ? l.titleBn : l.titleEn}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export default function TermPage(props: PageProps<"/[lang]/glossary/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <TermBody {...props} />
    </Suspense>
  );
}
