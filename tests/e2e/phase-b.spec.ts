import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const TOTAL = 18;

test.describe("Resource Library", () => {
  test("is in the navbar in both languages", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("link", { name: "Resource Library" }).click();
    await expect(page).toHaveURL(/\/en\/resources$/);
    await page.getByTestId("lang-bn").click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("রিসোর্স লাইব্রেরি");
  });

  test("lists all verified resources with official docs first", async ({ page }) => {
    await page.goto("/en/resources");
    const cards = page.getByTestId("resource-card");
    await expect(cards).toHaveCount(TOTAL);
    const officialFlags = await cards.evaluateAll((els) => els.map((e) => e.textContent?.includes("Official") ?? false));
    const firstNonOfficial = officialFlags.indexOf(false);
    expect(officialFlags.slice(firstNonOfficial).every((f) => !f)).toBe(true);
  });

  test("shows all 18 categories with counts", async ({ page }) => {
    await page.goto("/en/resources");
    await expect(page.locator("aside li")).toHaveCount(18);
  });

  test("search by text", async ({ page }) => {
    await page.goto("/en/resources");
    await page.getByLabel("Search resources").fill("OWASP");
    await page.getByRole("button", { name: "Apply filters" }).click();
    await expect(page.getByTestId("resource-card")).toHaveCount(1);
    await expect(page.getByTestId("resource-card")).toContainText("OWASP Top 10");
  });

  test("Bangla description search", async ({ page }) => {
    await page.goto("/bn/resources?q=" + encodeURIComponent("অনুশীলন"));
    expect(await page.getByTestId("resource-card").count()).toBeGreaterThan(0);
  });

  test("category filter via sidebar keeps other filters", async ({ page }) => {
    await page.goto("/en/resources?difficulty=BEGINNER");
    await page.locator("aside").getByRole("link", { name: /^Playwright/ }).click();
    await expect(page).toHaveURL(/difficulty=BEGINNER/);
    await expect(page).toHaveURL(/category=playwright/);
    await expect(page.getByTestId("resource-card")).toHaveCount(1);
    await expect(page.getByTestId("resource-card")).toContainText("Installation");
  });

  test("type, language and difficulty filters combine", async ({ page }) => {
    await page.goto("/en/resources");
    await page.getByRole("combobox", { name: "Type" }).selectOption("PRACTICE_SITE");
    await page.getByRole("combobox", { name: "Language" }).selectOption("EN");
    await page.getByRole("combobox", { name: "Level" }).selectOption("BEGINNER");
    await page.getByRole("button", { name: "Apply filters" }).click();
    const cards = page.getByTestId("resource-card");
    expect(await cards.count()).toBeGreaterThan(0);
    for (const text of await cards.allTextContents()) {
      expect(text).toContain("Practice website");
      expect(text).toContain("Beginner");
    }
  });

  test("Bangla-only filter shows the empty state honestly", async ({ page }) => {
    await page.goto("/en/resources?language=BN");
    await expect(page.getByText("No resources match")).toBeVisible();
    await page.getByRole("link", { name: "Clear" }).click();
    await expect(page.getByTestId("resource-card")).toHaveCount(TOTAL);
  });

  test("invalid filter values are ignored", async ({ page }) => {
    const res = await page.goto("/en/resources?type=%3Cscript%3E&category=nope&difficulty=EXPERT&language=fr");
    expect(res?.status()).toBe(200);
    await expect(page.getByTestId("resource-card")).toHaveCount(TOTAL);
  });

  test("every card is labelled third-party and opens the original safely in a new tab", async ({ page }) => {
    await page.goto("/en/resources");
    await expect(page.getByTestId("third-party")).toHaveCount(TOTAL);
    const links = page.getByTestId("resource-card").getByRole("link");
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
      await expect(link).toHaveAttribute("href", /^https:\/\//);
    }
  });

  test("pricing is 'not verified' unless the seed has evidence", async ({ page }) => {
    await page.goto("/en/resources");
    const prices = await page.getByTestId("pricing").allTextContents();
    expect(prices.filter((p) => p === "Free")).toHaveLength(3);
    expect(prices.filter((p) => p === "Price not verified")).toHaveLength(TOTAL - 3);
  });

  test("shows the last-verified date", async ({ page }) => {
    await page.goto("/en/resources?q=OWASP");
    await expect(page.getByTestId("resource-card")).toContainText(/Link checked: \d{1,2} \w{3} 2026/);
  });

  test("no serious axe violations", async ({ page }) => {
    await page.goto("/bn/resources");
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    expect(results.violations.filter((v) => ["serious", "critical"].includes(v.impact ?? "")).map((v) => v.id)).toEqual([]);
  });

  test("no horizontal overflow", async ({ page }) => {
    await page.goto("/bn/resources");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

test.describe("Lesson resource sections", () => {
  const ORDER = ["LEARN_BANGLA", "LEARN_ENGLISH", "VISUAL_EXPLANATION", "WATCH_VIDEO", "OFFICIAL_DOCS", "READ_MORE", "PRACTICE_SITE", "HANDS_ON", "ASSESSMENT", "RELATED_TOPICS"];

  test("regression lesson shows only relevant sections, in the required order", async ({ page }) => {
    await page.goto("/en/lessons/regression-testing");
    const shown = await page.locator('#keep-learning [data-testid^="resources-"]').evaluateAll((els) => els.map((e) => e.getAttribute("data-testid")!.replace("resources-", "")));
    expect(shown).toEqual(ORDER.filter((s) => shown.includes(s)));
    // No videos or visuals exist yet, so those sections are hidden rather than padded
    expect(shown).not.toContain("WATCH_VIDEO");
    expect(shown).not.toContain("VISUAL_EXPLANATION");
    for (const s of ["LEARN_BANGLA", "LEARN_ENGLISH", "OFFICIAL_DOCS", "PRACTICE_SITE", "HANDS_ON", "ASSESSMENT", "RELATED_TOPICS"]) expect(shown).toContain(s);
  });

  test("official docs section links the right resource", async ({ page }) => {
    await page.goto("/en/lessons/bug-life-cycle");
    await expect(page.getByTestId("resources-OFFICIAL_DOCS")).toContainText("Bugzilla: Understanding a Bug");
    await expect(page.getByTestId("resources-OFFICIAL_DOCS")).not.toContainText("Playwright");
  });

  test("related topics link to lessons that share glossary terms", async ({ page }) => {
    await page.goto("/en/lessons/severity-vs-priority");
    const related = page.getByTestId("resources-RELATED_TOPICS");
    await expect(related.getByRole("link", { name: /Bug Life Cycle/ })).toBeVisible();
    await related.getByRole("link", { name: /Bug Life Cycle/ }).click();
    await expect(page).toHaveURL(/\/en\/lessons\/bug-life-cycle$/);
  });

  test("internal jump links point at this lesson's own sections", async ({ page }) => {
    await page.goto("/bn/lessons/regression-testing");
    await page.getByTestId("resources-HANDS_ON").getByRole("link").first().click();
    await expect(page).toHaveURL(/#assignment$/);
    await expect(page.locator("#assignment")).toBeInViewport();
  });

  test("lesson page still has the 10 lesson sections (Phase A regression)", async ({ page }) => {
    await page.goto("/en/lessons/regression-testing");
    await expect(page.getByTestId("lesson-section")).toHaveCount(10);
  });
});
