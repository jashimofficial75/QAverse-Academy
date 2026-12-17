import type { Locale } from "@/lib/locale";
import { getDictionary } from "@/lib/dictionary";
import { formatDate } from "@/lib/format";

const TYPE_ICON: Record<string, string> = {
  OFFICIAL_DOCS: "📘", YOUTUBE_VIDEO: "▶", VIDEO_COURSE: "🎬", ARTICLE: "📄", PDF: "📑", INTERACTIVE_TUTORIAL: "⌨",
  PRACTICE_SITE: "🧪", GITHUB_REPO: "⑂", SAMPLE_PROJECT: "📦", INFOGRAPHIC: "📊", DIAGRAM: "◇", CHECKLIST: "☑",
};

export type ResourceCardData = {
  slug: string;
  title: string;
  descriptionEn: string;
  descriptionBn: string;
  type: keyof ReturnType<typeof getDictionary>["resourceTypes"];
  language: "BN" | "EN" | "BN_EN";
  difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  provider: string;
  isOfficial: boolean;
  isThirdParty: boolean;
  originalUrl: string;
  estimatedMinutes: number | null;
  pricing: "UNKNOWN" | "FREE" | "FREEMIUM" | "PAID";
  lastVerifiedAt: Date | null;
  category: { nameEn: string; nameBn: string };
};

export function ResourceCard({ r, locale, compact = false }: { r: ResourceCardData; locale: Locale; compact?: boolean }) {
  const t = getDictionary(locale);
  const rt = t.resources;
  const host = new URL(r.originalUrl).hostname.replace(/^www\./, "");
  return (
    <article data-testid="resource-card" className="flex h-full flex-col rounded-xl border border-line bg-card p-4">
      <div className="flex items-start gap-3">
        {/* Fallback thumbnail: an icon for the resource type, no external image request */}
        <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-paper text-lg">{TYPE_ICON[r.type] ?? "🔗"}</span>
        <div className="min-w-0">
          <h3 className="font-semibold leading-snug" lang="en">{r.title}</h3>
          <p className="mt-0.5 text-sm text-muted">
            {rt.by} <span lang="en">{r.provider}</span> · <span lang="en">{host}</span>
          </p>
        </div>
      </div>
      {!compact && <p className="mt-3 text-sm" lang={locale}>{locale === "bn" ? r.descriptionBn : r.descriptionEn}</p>}
      <ul className="mt-3 flex flex-wrap gap-1.5 text-xs" aria-label="Details">
        {r.isOfficial && <li className="rounded-full bg-brand px-2 py-0.5 font-medium text-white">{rt.official}</li>}
        {r.isThirdParty && <li data-testid="third-party" className="rounded-full border border-line px-2 py-0.5">{rt.thirdParty}</li>}
        <li className="rounded-full bg-paper px-2 py-0.5">{t.resourceTypes[r.type]}</li>
        <li className="rounded-full bg-paper px-2 py-0.5">{t.languages[r.language]}</li>
        <li className="rounded-full bg-paper px-2 py-0.5">{t.difficulty[r.difficulty]}</li>
        <li data-testid="pricing" className={`rounded-full px-2 py-0.5 ${r.pricing === "UNKNOWN" ? "bg-paper text-muted" : "bg-bn-soft"}`}>{t.pricing[r.pricing]}</li>
        {r.estimatedMinutes && <li className="rounded-full bg-paper px-2 py-0.5">{r.estimatedMinutes.toLocaleString(locale === "bn" ? "bn-BD" : "en-US")} {rt.minutes}</li>}
      </ul>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
        {r.lastVerifiedAt && (
          <span className="text-xs text-muted">✓ {rt.verified}: {formatDate(r.lastVerifiedAt, locale)}</span>
        )}
        <a
          href={r.originalUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="rounded-md bg-brand px-3 py-1.5 text-sm font-semibold text-white hover:opacity-90"
        >
          {rt.open} ↗<span className="sr-only"> {rt.opensNewTab}: {r.title}</span>
        </a>
      </div>
    </article>
  );
}
