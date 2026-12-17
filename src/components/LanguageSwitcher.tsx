"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { LOCALES, LOCALE_COOKIE, switchLocalePath, type Locale } from "@/lib/locale";

const ONE_YEAR = 60 * 60 * 24 * 365;

type Props = { locale: Locale; label: string; names: Record<Locale, string> };

/** Static version for the prerendered shell: links to each language's home until the live switcher streams in. */
export function LanguageSwitcherFallback(props: Props) {
  return <SwitcherLinks {...props} hrefFor={(l) => `/${l}`} />;
}

export function LanguageSwitcher(props: Props) {
  const pathname = usePathname();
  const query = useSearchParams().toString();
  return <SwitcherLinks {...props} hrefFor={(l) => `${switchLocalePath(pathname, l)}${query ? `?${query}` : ""}`} />;
}

function SwitcherLinks({ locale, label, names, hrefFor }: Props & { hrefFor: (l: Locale) => string }) {

  return (
    <div role="group" aria-label={label} className="inline-flex rounded-lg border border-line bg-card p-0.5">
      {LOCALES.map((l) => {
        const active = l === locale;
        const href = hrefFor(l);
        return (
          <Link
            key={l}
            href={href}
            lang={l}
            hrefLang={l}
            aria-current={active ? "true" : undefined}
            data-testid={`lang-${l}`}
            onClick={() => {
              document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
            }}
            className={`rounded-md px-3 py-1.5 text-sm font-medium ${
              active ? "bg-brand text-white" : "text-ink hover:bg-line/50"
            }`}
          >
            {names[l]}
          </Link>
        );
      })}
    </div>
  );
}
