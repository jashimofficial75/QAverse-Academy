import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/locale";
import { formatNumber, getDictionary } from "@/lib/dictionary";
import { getStats } from "@/lib/queries";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const stats = await getStats();
  const sections = Object.values(t.sections);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <section className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">{t.tagline}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">{t.home.heroTitle}</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">{t.home.heroBody}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/${lang}/lessons`} className="rounded-lg bg-brand px-5 py-3 font-semibold text-white hover:opacity-90">
              {t.home.startLearning}
            </Link>
            <Link href={`/${lang}/glossary`} className="rounded-lg border border-ink/20 bg-card px-5 py-3 font-semibold hover:bg-line/40">
              {t.home.browseGlossary}
            </Link>
          </div>
          <dl className="mt-10 flex flex-wrap gap-8">
            {[
              [stats.modules, t.home.statModules],
              [stats.lessons, t.home.statLessons],
              [stats.terms, t.home.statTerms],
            ].map(([n, label]) => (
              <div key={String(label)}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-3xl font-bold text-brand">
                  {formatNumber(Number(n), lang)} <span className="text-base font-medium text-muted">{label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-2xl border border-line bg-card p-6">
          <h2 className="font-semibold">{t.home.howTitle}</h2>
          <ol className="mt-4 space-y-2">
            {sections.map((s, i) => (
              <li key={s} className="flex items-baseline gap-3">
                <span className="w-6 shrink-0 text-right font-mono text-sm text-accent">{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mt-16 rounded-2xl border border-dashed border-line p-6">
        <h2 className="font-semibold">{t.home.upcomingTitle}</h2>
        <p className="mt-1 text-sm text-muted">{t.home.upcomingBody}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {t.upcoming.map((u) => (
            <li key={u} className="rounded-full bg-accent-soft px-3 py-1 text-sm">{u}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
