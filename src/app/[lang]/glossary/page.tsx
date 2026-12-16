import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/PageSkeleton";
import { isLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/dictionary";
import { MAX_QUERY_LENGTH, getGlossaryCategories, normaliseQuery, searchGlossary } from "@/lib/queries";

export async function generateMetadata({ params }: PageProps<"/[lang]/glossary">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: t.glossary.title,
    description: t.glossary.intro,
    alternates: { languages: { bn: "/bn/glossary", en: "/en/glossary" } },
  };
}

async function GlossaryBody({ params, searchParams }: PageProps<"/[lang]/glossary">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const sp = await searchParams;
  const q = normaliseQuery(sp.q);
  const categories = await getGlossaryCategories();
  const rawCat = normaliseQuery(sp.category);
  const category = categories.includes(rawCat) ? rawCat : "";
  const terms = await searchGlossary(q, category);

  // Group by first letter for A–Z browsing when not searching
  const groups = new Map<string, typeof terms>();
  for (const term of terms) {
    const key = q ? "" : term.term[0].toUpperCase();
    groups.set(key, [...(groups.get(key) ?? []), term]);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold">{t.glossary.title}</h1>
      <p className="mt-2 text-muted">{t.glossary.intro}</p>

      <form role="search" method="get" className="mt-6 flex flex-col gap-3 rounded-xl border border-line bg-card p-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="q" className="block text-sm font-medium">{t.glossary.searchLabel}</label>
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={q}
            maxLength={MAX_QUERY_LENGTH}
            placeholder={t.glossary.searchPlaceholder}
            className="mt-1 w-full rounded-md border border-line bg-paper px-3 py-2"
          />
        </div>
        <div>
          <label htmlFor="category" className="block text-sm font-medium">{t.glossary.category}</label>
          <select id="category" name="category" defaultValue={category} className="mt-1 w-full rounded-md border border-line bg-paper px-3 py-2 sm:w-52">
            <option value="">{t.glossary.allCategories}</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex gap-2">
          <button type="submit" className="rounded-md bg-brand px-4 py-2 font-semibold text-white">{t.glossary.search}</button>
          {(q || category) && (
            <Link href={`/${lang}/glossary`} className="rounded-md border border-line px-4 py-2">{t.glossary.clear}</Link>
          )}
        </div>
      </form>

      <p className="mt-6 text-sm text-muted" role="status" data-testid="result-count">{t.glossary.results(terms.length)}</p>

      {terms.length === 0 ? (
        <p className="mt-4 rounded-lg bg-card p-6">{t.glossary.none}</p>
      ) : (
        [...groups.entries()].map(([letter, list]) => (
          <section key={letter || "results"} className="mt-6" aria-label={letter || undefined}>
            {letter && <h2 className="font-mono text-lg font-semibold text-accent">{letter}</h2>}
            <ul className="mt-2 grid gap-3 sm:grid-cols-2">
              {list.map((term) => (
                <li key={term.id} data-testid="glossary-item">
                  <Link href={`/${lang}/glossary/${term.slug}`} className="block h-full rounded-xl border border-line bg-card p-4 hover:shadow-md">
                    <span className="flex items-start justify-between gap-2">
                      <span className="font-semibold" lang="en">{term.term}</span>
                      <span className="shrink-0 rounded-full bg-paper px-2 py-0.5 text-xs text-muted">{term.category}</span>
                    </span>
                    <span className="mt-2 line-clamp-3 block text-sm" lang={lang}>
                      {lang === "bn" ? term.definitionBn : term.definitionEn}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}

export default function GlossaryPage(props: PageProps<"/[lang]/glossary">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <GlossaryBody {...props} />
    </Suspense>
  );
}
