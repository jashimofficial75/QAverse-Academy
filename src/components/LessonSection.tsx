import type { ReactNode } from "react";

export function LessonSection({
  id,
  index,
  title,
  tone = "default",
  children,
}: {
  id: string;
  index: number;
  title: string;
  tone?: "default" | "bangla" | "accent";
  children: ReactNode;
}) {
  const toneClass =
    tone === "bangla" ? "bg-bn-soft border-brand/20" : tone === "accent" ? "bg-accent-soft border-accent/30" : "bg-card border-line";
  return (
    <section id={id} aria-labelledby={`${id}-title`} data-testid="lesson-section" className={`scroll-mt-24 rounded-xl border p-5 sm:p-6 ${toneClass}`}>
      <h2 id={`${id}-title`} className="flex items-baseline gap-3 text-xl font-semibold">
        <span className="font-mono text-sm text-accent">{String(index).padStart(2, "0")}</span>
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

/** Shows text in the reader's language and keeps the other language one click away. */
export function BilingualBlock({
  primary,
  secondary,
  primaryLang,
  secondaryLang,
  toggleLabel,
}: {
  primary: string;
  secondary: string;
  primaryLang: string;
  secondaryLang: string;
  toggleLabel: string;
}) {
  return (
    <div>
      <p lang={primaryLang}>{primary}</p>
      <details className="mt-2 text-sm text-muted">
        <summary className="cursor-pointer select-none font-medium text-brand">{toggleLabel}</summary>
        <p lang={secondaryLang} className="mt-1">{secondary}</p>
      </details>
    </div>
  );
}
