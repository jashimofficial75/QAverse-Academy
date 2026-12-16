import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hind_Siliguri, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "../globals.css";
import { LOCALES, isLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/dictionary";
import { SiteHeader } from "@/components/SiteHeader";

const hind = Hind_Siliguri({ variable: "--font-hind", subsets: ["bengali", "latin"], weight: ["400", "500", "600", "700"] });
const plex = IBM_Plex_Sans({ variable: "--font-plex", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500"] });

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
    title: { default: t.brand, template: `%s · ${t.brand}` },
    description: t.tagline,
    alternates: { languages: { bn: "/bn", en: "/en", "x-default": "/bn" } },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html lang={lang} className={`${hind.variable} ${plex.variable} ${plexMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-card focus:px-3 focus:py-2">
          {lang === "bn" ? "মূল কনটেন্টে যান" : "Skip to content"}
        </a>
        <SiteHeader locale={lang} />
        <main id="main" className="flex-1">{children}</main>
        <footer className="border-t border-line py-6 text-sm text-muted">
          <div className="mx-auto max-w-6xl px-4">
            <p>© {t.brand}</p>
            <p className="mt-1">{t.footer}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
