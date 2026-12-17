import type { Locale } from "./locale";

/** Dates are shown in Bangladesh time. */
export function formatDate(date: Date | string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "bn" ? "bn-BD" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(new Date(date));
}
