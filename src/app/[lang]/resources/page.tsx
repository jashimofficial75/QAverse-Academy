import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { isLocale } from "@/lib/locale";
import { getDictionary, formatNumber } from "@/lib/dictionary";
import { DIFFICULTIES, MAX_QUERY_LENGTH, RESOURCE_LANGUAGES, RESOURCE_TYPES, getResourceCategories, normaliseQuery, searchResources } from "@/lib/queries";
import { ResourceCard } from "@/components/ResourceCard";
import { PageSkeleton } from "@/components/PageSkeleton";

export async function generateMetadata({ params }: PageProps<"/[lang]/resources">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: t.resources.title,
    description: t.resources.intro,
    alternates: { languages: { bn: "/bn/resources", en: "/en/resources" } },
  };
}

async function ResourcesBody({ params, searchParams }: PageProps<"/[lang]/resources">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const rt = t.resources;
  const sp = await searchParams;
  const categories = await getResourceCategories();
  const raw = {
    q: normaliseQuery(sp.q),
    category: normaliseQuery(sp.category),
    type: normaliseQuery(sp.type),
    language: normaliseQuery(sp.language),
    difficulty: normaliseQuery(sp.difficulty),
  };
  // Drop unknown filter values instead of erroring
  const f = {
    q: raw.q,
    category: categories.some((c) => c.slug === raw.category) ? raw.category : "",
    type: (RESOURCE_TYPES as readonly string[]).includes(raw.type) ? raw.type : "",
    language: (RESOURCE_LANGUAGES as readonly string[]).includes(raw.language) ? raw.language : "",
    difficulty: (DIFFICULTIES as readonly string[]).includes(raw.difficulty) ? raw.difficulty : "",
  };
  const results = await searchResources(f);
  const filtered = Object.values(f).some(Boolean);
  const catHref = (slug: string) => {
    const p = new URLSearchParams(Object.entries({ ...f, category: slug }).filter(([, v]) => v));
    return `/${lang}/resources${p.size ? `?${p}` : ""}`;
  };

  const select = (id: keyof typeof f, label: string, options: { value: string; label: string }[]) => (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">{label}</label>
      <select id={id} name={id} defaultValue={f[id]} className="mt-1 w-full rounded-md border border-line bg-paper px-3 py-2">
        <option value="">{rt.all}</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[14rem_1fr]">
      <aside className="min-w-0">
        <h2 className="text-sm font-semibold">{rt.categoriesTitle}</h2>
        <ul className="mt-3 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0.5 lg:overflow-visible">
          {categories.map((c) => {
            const active = f.category === c.slug;
            return (
              <li key={c.slug} className="shrink-0">
                <Link
                  href={catHref(active ? "" : c.slug)}
                  aria-current={active ? "true" : undefined}
                  className={`flex items-center justify-between gap-3 rounded-md px-2.5 py-1.5 text-sm ${active ? "bg-brand text-white" : c.count ? "hover:bg-line/50" : "text-muted"}`}
                >
                  <span>{lang === "bn" ? c.nameBn : c.nameEn}</span>
                  <span className="font-mono text-xs">{formatNumber(c.count, lang)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </aside>

      <div className="min-w-0">
        <h1 className="text-3xl font-bold">{rt.title}</h1>
        <p className="mt-2 max-w-3xl text-muted">{rt.intro}</p>

        <form role="search" method="get" className="mt-6 grid gap-3 rounded-xl border border-line bg-card p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-4">
            <label htmlFor="q" className="block text-sm font-medium">{rt.searchLabel}</label>
            <input id="q" name="q" type="search" defaultValue={f.q} maxLength={MAX_QUERY_LENGTH} placeholder={rt.searchPlaceholder} className="mt-1 w-full rounded-md border border-line bg-paper px-3 py-2" />
          </div>
          {f.category && <input type="hidden" name="category" value={f.category} />}
          {select("type", rt.type, RESOURCE_TYPES.map((v) => ({ value: v, label: t.resourceTypes[v] })))}
          {select("language", rt.language, RESOURCE_LANGUAGES.map((v) => ({ value: v, label: t.languages[v] })))}
          {select("difficulty", rt.difficulty, DIFFICULTIES.map((v) => ({ value: v, label: t.difficulty[v] })))}
          <div className="flex items-end gap-2">
            <button type="submit" className="rounded-md bg-brand px-4 py-2 font-semibold text-white">{rt.apply}</button>
            {filtered && <Link href={`/${lang}/resources`} className="rounded-md border border-line px-4 py-2">{rt.clear}</Link>}
          </div>
        </form>

        <p className="mt-6 text-sm text-muted" role="status" data-testid="resource-count">{rt.results(results.length)}</p>
        {results.length === 0 ? (
          <p className="mt-4 rounded-lg bg-card p-6">{rt.none}</p>
        ) : (
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {results.map((r) => <li key={r.slug}><ResourceCard r={r} locale={lang} /></li>)}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function ResourcesPage(props: PageProps<"/[lang]/resources">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ResourcesBody {...props} />
    </Suspense>
  );
}
