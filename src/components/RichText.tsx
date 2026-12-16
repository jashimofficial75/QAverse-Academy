import { Fragment } from "react";

/**
 * Minimal, safe text renderer for lesson content: paragraphs split on blank lines,
 * and `inline code` in backticks. No HTML from the database is ever injected.
 */
export function RichText({ text, lang }: { text: string; lang?: string }) {
  const paragraphs = text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return (
    <div className="prose-qa" lang={lang}>
      {paragraphs.map((p, i) => (
        <p key={i}>
          {p.split(/(`[^`]+`)/g).map((chunk, j) =>
            chunk.startsWith("`") && chunk.endsWith("`") && chunk.length > 2 ? (
              <code key={j} lang="en">{chunk.slice(1, -1)}</code>
            ) : (
              <Fragment key={j}>{chunk}</Fragment>
            ),
          )}
        </p>
      ))}
    </div>
  );
}
