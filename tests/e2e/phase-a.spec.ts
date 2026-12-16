import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const LESSON = "regression-testing";

test.describe("Locale routing", () => {
  test("root redirects to Bangla for a non-Bangla, non-English browser", async ({ browser }) => {
    const context = await browser.newContext({ locale: "de-DE" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/bn$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "bn");
    await context.close();
  });

  test("root follows an English browser", async ({ page }) => {
    await page.context().setExtraHTTPHeaders({ "Accept-Language": "en-US,en;q=0.9" });
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
  });

  test("paths without a locale are prefixed and keep the path", async ({ page }) => {
    await page.context().setExtraHTTPHeaders({ "Accept-Language": "en" });
    await page.goto(`/lessons/${LESSON}`);
    await expect(page).toHaveURL(new RegExp(`/en/lessons/${LESSON}$`));
  });
});

test.describe("Language switcher", () => {
  test("switches language on the same page and keeps query string", async ({ page }) => {
    await page.goto("/en/glossary?q=regression");
    await page.getByTestId("lang-bn").click();
    await expect(page).toHaveURL(/\/bn\/glossary\?q=regression$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "bn");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("টেকনিক্যাল গ্লসারি");
    await expect(page.getByLabel("Term খুঁজুন")).toHaveValue("regression");
  });

  test("remembers the choice for the next visit to /", async ({ page }) => {
    await page.context().setExtraHTTPHeaders({ "Accept-Language": "bn" });
    await page.goto("/bn");
    await page.getByTestId("lang-en").click();
    await expect(page).toHaveURL(/\/en$/);
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
  });

  test("marks the active language and is keyboard reachable", async ({ page }) => {
    await page.goto("/bn");
    await expect(page.getByTestId("lang-bn")).toHaveAttribute("aria-current", "true");
    await page.getByTestId("lang-en").focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/en$/);
  });
});

test.describe("Bilingual lesson", () => {
  test("renders all 10 sections in the required order", async ({ page }) => {
    await page.goto(`/en/lessons/${LESSON}`);
    const titles = page.getByTestId("lesson-section").locator("h2");
    await expect(titles).toHaveCount(10);
    const expected = [
      "English Technical Definition", "বাংলা সহজ ব্যাখ্যা", "English Explanation", "Bangla Practical Example",
      "Industry Use Case", "Technical Terminology", "Common Mistakes", "Interview Questions",
      "Practical Assignment", "Summary",
    ];
    for (const [i, name] of expected.entries()) await expect(titles.nth(i)).toContainText(name);
  });

  test("Bangla content is marked lang=bn and technical terms stay in English", async ({ page }) => {
    await page.goto(`/bn/lessons/${LESSON}`);
    const bangla = page.locator("#bangla [lang=bn]").first();
    await expect(bangla).toContainText("Regression Testing");
    await expect(page.locator("#terminology dt").first()).toHaveAttribute("lang", "en");
  });

  test("the other language is one click away", async ({ page }) => {
    await page.goto(`/bn/lessons/${LESSON}`);
    const toggle = page.locator("#summary details");
    await expect(toggle.locator("p[lang=en]")).toBeHidden();
    await toggle.locator("summary").click();
    await expect(toggle.locator("p[lang=en]")).toBeVisible();
  });

  test("interview answers are hidden until opened", async ({ page }) => {
    await page.goto(`/en/lessons/${LESSON}`);
    const q = page.locator("#interview li").first();
    await expect(q.locator("details p").first()).toBeHidden();
    await q.getByText("Model answer").click();
    await expect(q.locator("details p").first()).toBeVisible();
  });

  test("terminology links open the glossary term", async ({ page }) => {
    await page.goto(`/en/lessons/${LESSON}`);
    await page.locator("#terminology").getByRole("link", { name: "Retesting" }).click();
    await expect(page).toHaveURL(/\/en\/glossary\/retesting$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Retesting");
  });

  test("unknown lesson shows the 404 page", async ({ page }) => {
    await page.goto("/en/lessons/does-not-exist");
    await expect(page.getByText("Page not found")).toBeVisible();
  });

  test("lesson list links to every pilot lesson", async ({ page }) => {
    await page.goto("/bn/lessons");
    for (const slug of ["regression-testing", "bug-life-cycle", "severity-vs-priority"])
      await expect(page.locator(`a[href="/bn/lessons/${slug}"]`)).toBeVisible();
  });
});

test.describe("Glossary", () => {
  test("lists all terms grouped A–Z", async ({ page }) => {
    await page.goto("/en/glossary");
    await expect(page.getByTestId("glossary-item")).toHaveCount(40);
  });

  test("English search ranks the exact term first", async ({ page }) => {
    await page.goto("/en/glossary");
    await page.getByLabel("Search terms").fill("api");
    await page.getByRole("button", { name: "Search" }).click();
    await expect(page.getByTestId("glossary-item").first()).toContainText("API");
  });

  test("Bangla search finds terms by their Bangla explanation", async ({ page }) => {
    await page.goto("/bn/glossary?q=" + encodeURIComponent("বাগ"));
    await expect(page.getByTestId("glossary-item").first()).toContainText("Bug");
  });

  test("alias search works (RTM)", async ({ page }) => {
    await page.goto("/en/glossary?q=RTM");
    await expect(page.getByTestId("glossary-item").first()).toContainText("Traceability Matrix");
  });

  test("category filter narrows results", async ({ page }) => {
    await page.goto("/en/glossary");
    await page.getByLabel("Category").selectOption("Defect Management");
    await page.getByRole("button", { name: "Search" }).click();
    const items = page.getByTestId("glossary-item");
    expect(await items.count()).toBeGreaterThan(0);
    for (const text of await items.allTextContents()) expect(text).toContain("Defect Management");
  });

  test("no-results state and clear", async ({ page }) => {
    await page.goto("/en/glossary?q=zzzzzz");
    await expect(page.getByText("No terms match")).toBeVisible();
    await page.getByRole("link", { name: "Clear" }).click();
    await expect(page.getByTestId("glossary-item")).toHaveCount(40);
  });

  test("an unknown category is ignored, not an error", async ({ page }) => {
    await page.goto("/en/glossary?category=%3Cscript%3E");
    await expect(page.getByTestId("glossary-item")).toHaveCount(40);
  });

  test("very long queries are truncated safely", async ({ page }) => {
    const res = await page.goto("/en/glossary?q=" + "a".repeat(5000));
    expect(res?.status()).toBe(200);
    await expect(page.getByLabel("Search terms")).toHaveValue("a".repeat(80));
  });

  test("term page shows both languages, reader's language first", async ({ page }) => {
    await page.goto("/bn/glossary/regression-testing");
    const blocks = page.locator("section[lang]");
    await expect(blocks.first()).toHaveAttribute("lang", "bn");
    await expect(blocks.nth(1)).toHaveAttribute("lang", "en");
    await expect(page.getByText("Used in lessons").or(page.getByText("যেসব লেসনে আছে"))).toBeVisible();
  });
});

test.describe("SEO and accessibility", () => {
  test("pages publish absolute hreflang alternates", async ({ page }) => {
    await page.goto(`/en/lessons/${LESSON}`);
    await expect(page.locator('link[rel=alternate][hreflang=bn]')).toHaveAttribute("href", /^https?:\/\/.+\/bn\/lessons\/regression-testing$/);
  });

  for (const path of ["/bn", "/en/lessons", `/bn/lessons/${LESSON}`, "/en/glossary", "/bn/glossary/bug"]) {
    test(`no serious axe violations on ${path}`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
      const serious = results.violations.filter((v) => ["serious", "critical"].includes(v.impact ?? ""));
      expect(serious.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    });
  }

  test("no horizontal overflow", async ({ page }) => {
    for (const path of ["/bn", `/bn/lessons/${LESSON}`, "/bn/glossary"]) {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });

  test("no console errors on the lesson page", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto(`/bn/lessons/${LESSON}`);
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });
});
