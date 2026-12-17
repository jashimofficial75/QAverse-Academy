import Link from "next/link";
import { Suspense } from "react";
import type { Locale } from "@/lib/locale";
import { getDictionary } from "@/lib/dictionary";
import { LanguageSwitcher, LanguageSwitcherFallback } from "./LanguageSwitcher";
import { NavLinks } from "./NavLinks";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const links = [
    { href: `/${locale}/lessons`, label: t.nav.lessons },
    { href: `/${locale}/glossary`, label: t.nav.glossary },
    { href: `/${locale}/resources`, label: t.nav.resources },
  ];
  const switcher = { locale, label: t.language.label, names: { bn: t.language.bn, en: t.language.en } };
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link href={`/${locale}`} className="flex items-center gap-2 font-semibold text-ink">
          <span aria-hidden className="grid h-8 w-8 place-items-center rounded-md bg-brand text-sm font-bold text-white">QA</span>
          <span>{t.brand}</span>
        </Link>
        <Suspense fallback={<NavLinks links={links} label={t.nav.menu} activePath="" />}>
          <NavLinks links={links} label={t.nav.menu} />
        </Suspense>
        <div className="ml-auto">
          <Suspense fallback={<LanguageSwitcherFallback {...switcher} />}>
            <LanguageSwitcher {...switcher} />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
