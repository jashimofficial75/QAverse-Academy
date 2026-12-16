import { describe, expect, it } from "vitest";
import { isLocale, negotiateLocale, switchLocalePath, other } from "@/lib/locale";

describe("isLocale", () => {
  it("accepts only bn and en", () => {
    expect(isLocale("bn")).toBe(true);
    expect(isLocale("en")).toBe(true);
    for (const v of ["BN", "fr", "", undefined, null, 1]) expect(isLocale(v)).toBe(false);
  });
});

describe("negotiateLocale", () => {
  it("prefers a valid cookie", () => {
    expect(negotiateLocale("en", "bn-BD,bn;q=0.9")).toBe("en");
  });
  it("ignores an invalid cookie and uses Accept-Language", () => {
    expect(negotiateLocale("fr", "en-US,en;q=0.9")).toBe("en");
  });
  it("respects q-values", () => {
    expect(negotiateLocale(undefined, "fr;q=1, en;q=0.4, bn;q=0.8")).toBe("bn");
  });
  it("ignores q=0", () => {
    expect(negotiateLocale(undefined, "en;q=0")).toBe("bn");
  });
  it("defaults to Bangla", () => {
    expect(negotiateLocale(undefined, null)).toBe("bn");
    expect(negotiateLocale(undefined, "de-DE")).toBe("bn");
  });
});

describe("switchLocalePath", () => {
  it("swaps the first segment and keeps the rest", () => {
    expect(switchLocalePath("/bn/lessons/regression-testing", "en")).toBe("/en/lessons/regression-testing");
    expect(switchLocalePath("/en", "bn")).toBe("/bn");
  });
  it("prefixes paths without a locale", () => {
    expect(switchLocalePath("/", "en")).toBe("/en");
    expect(switchLocalePath("/glossary", "bn")).toBe("/bn/glossary");
  });
  it("does not treat a lookalike segment as a locale", () => {
    expect(switchLocalePath("/bnx/a", "en")).toBe("/en/bnx/a");
  });
});

it("other() flips the language", () => {
  expect(other("bn")).toBe("en");
  expect(other("en")).toBe("bn");
});
