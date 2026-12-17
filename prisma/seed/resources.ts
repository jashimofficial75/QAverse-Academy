// Resource Library seed. Every URL below was fetched and its content checked on the date in
// `verifiedAt` (UTC) before it was added. `pricing` is set only where the page itself states it,
// with the wording kept in `pricingEvidence`; everything else stays UNKNOWN.
type B = { en: string; bn: string };

export const categories: { slug: string; nameEn: string; nameBn: string }[] = [
  { slug: "manual-testing", nameEn: "Manual Testing", nameBn: "Manual Testing" },
  { slug: "test-management", nameEn: "Test Management", nameBn: "Test Management" },
  { slug: "test-design-techniques", nameEn: "Test Design Techniques", nameBn: "Test Design Techniques" },
  { slug: "api-testing", nameEn: "API Testing", nameBn: "API Testing" },
  { slug: "database-testing", nameEn: "Database Testing", nameBn: "Database Testing" },
  { slug: "sql", nameEn: "SQL", nameBn: "SQL" },
  { slug: "security-testing", nameEn: "Security Testing", nameBn: "Security Testing" },
  { slug: "automation-testing", nameEn: "Automation Testing", nameBn: "Automation Testing" },
  { slug: "javascript", nameEn: "JavaScript", nameBn: "JavaScript" },
  { slug: "playwright", nameEn: "Playwright", nameBn: "Playwright" },
  { slug: "performance-testing", nameEn: "Performance Testing", nameBn: "Performance Testing" },
  { slug: "fintech", nameEn: "FinTech", nameBn: "FinTech" },
  { slug: "edtech", nameEn: "EdTech", nameBn: "EdTech" },
  { slug: "agile-testing", nameEn: "Agile Testing", nameBn: "Agile Testing" },
  { slug: "devops-ci-cd", nameEn: "DevOps and CI/CD", nameBn: "DevOps ও CI/CD" },
  { slug: "accessibility-testing", nameEn: "Accessibility Testing", nameBn: "Accessibility Testing" },
  { slug: "interview-preparation", nameEn: "Interview Preparation", nameBn: "Interview প্রস্তুতি" },
  { slug: "professional-development", nameEn: "Professional Development", nameBn: "পেশাগত উন্নয়ন" },
];

export type ResourceSeed = {
  slug: string;
  title: string;
  description: B;
  category: string;
  topic: string;
  type: "OFFICIAL_DOCS" | "ARTICLE" | "INTERACTIVE_TUTORIAL" | "PRACTICE_SITE" | "GITHUB_REPO";
  language: "EN" | "BN" | "BN_EN";
  difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  provider: string;
  isOfficial: boolean;
  url: string;
  minutes?: number;
  pricing?: { status: "FREE" | "FREEMIUM" | "PAID"; evidence: string };
  verifiedAt: string; // ISO date the page content was fetched and checked
  verifyNote: string;
  lessons?: { slug: string; section: "OFFICIAL_DOCS" | "READ_MORE" | "PRACTICE_SITE" | "HANDS_ON" | "RELATED_TOPICS" }[];
};

export const resources: ResourceSeed[] = [
  {
    slug: "playwright-docs-intro",
    title: "Playwright: Installation and first test",
    description: {
      en: "Official getting-started guide for Playwright Test: install it, run the example tests and read the HTML report.",
      bn: "Playwright Test-এর অফিসিয়াল শুরু করার গাইড: Install করা, উদাহরণ Test চালানো এবং HTML Report দেখা।",
    },
    category: "playwright", topic: "Playwright setup", type: "OFFICIAL_DOCS", language: "EN", difficulty: "BEGINNER",
    provider: "Playwright (Microsoft)", isOfficial: true, url: "https://playwright.dev/docs/intro", minutes: 20,
    verifiedAt: "2026-12-16T07:51:00Z", verifyNote: 'Page title "Installation | Playwright"',
    lessons: [{ slug: "regression-testing", section: "OFFICIAL_DOCS" }],
  },
  {
    slug: "playwright-docs-pom",
    title: "Playwright: Page object models",
    description: {
      en: "Official guide to structuring large Playwright suites with page object classes, with a worked example.",
      bn: "বড় Playwright Test Suite-কে Page Object Class দিয়ে সাজানোর অফিসিয়াল গাইড, উদাহরণসহ।",
    },
    category: "playwright", topic: "Page Object Model", type: "OFFICIAL_DOCS", language: "EN", difficulty: "INTERMEDIATE",
    provider: "Playwright (Microsoft)", isOfficial: true, url: "https://playwright.dev/docs/pom", minutes: 15,
    verifiedAt: "2026-12-16T07:05:00Z", verifyNote: 'Page title "Page object models | Playwright"',
    lessons: [{ slug: "regression-testing", section: "RELATED_TOPICS" }],
  },
  {
    slug: "playwright-github",
    title: "microsoft/playwright on GitHub",
    description: {
      en: "Source code, issues and releases for Playwright, a framework for web testing and automation across Chromium, Firefox and WebKit.",
      bn: "Playwright-এর Source Code, Issue এবং Release। এটি Chromium, Firefox ও WebKit-এ Web Testing ও Automation-এর Framework।",
    },
    category: "playwright", topic: "Playwright source", type: "GITHUB_REPO", language: "EN", difficulty: "ADVANCED",
    provider: "Microsoft", isOfficial: true, url: "https://github.com/microsoft/playwright",
    verifiedAt: "2026-11-19T23:55:00Z", verifyNote: "Repository microsoft/playwright, license Apache-2.0",
  },
  {
    slug: "github-actions-docs",
    title: "GitHub Actions documentation",
    description: {
      en: "Official docs for automating build, test and deployment workflows in a repository, the usual home of a CI regression run.",
      bn: "Repository-তে Build, Test ও Deployment Workflow Automate করার অফিসিয়াল Documentation। CI-তে Regression Test চালানো সাধারণত এখানেই সেট করা হয়।",
    },
    category: "devops-ci-cd", topic: "CI/CD pipelines", type: "OFFICIAL_DOCS", language: "EN", difficulty: "INTERMEDIATE",
    provider: "GitHub", isOfficial: true, url: "https://docs.github.com/en/actions", minutes: 30,
    verifiedAt: "2026-10-25T12:09:00Z", verifyNote: 'Page title "GitHub Actions documentation - GitHub Docs"',
    lessons: [{ slug: "regression-testing", section: "READ_MORE" }],
  },
  {
    slug: "bugzilla-understanding-a-bug",
    title: "Bugzilla: Understanding a Bug",
    description: {
      en: "Bugzilla's official user guide to bug fields, including status and resolution, and how priority and severity are defined.",
      bn: "Bugzilla-র অফিসিয়াল User Guide: একটি Bug-এর Field-গুলো, যেমন Status ও Resolution, এবং Priority ও Severity কীভাবে সংজ্ঞায়িত।",
    },
    category: "test-management", topic: "Bug tracking", type: "OFFICIAL_DOCS", language: "EN", difficulty: "BEGINNER",
    provider: "Bugzilla (Mozilla)", isOfficial: true, url: "https://bugzilla.readthedocs.io/en/latest/using/understanding.html", minutes: 15,
    verifiedAt: "2026-12-17T03:35:00Z", verifyNote: 'Page title "2.3. Understanding a Bug"; covers Importance (Priority and Severity) and Status',
    lessons: [
      { slug: "bug-life-cycle", section: "OFFICIAL_DOCS" },
      { slug: "severity-vs-priority", section: "OFFICIAL_DOCS" },
    ],
  },
  {
    slug: "the-internet-herokuapp",
    title: "The Internet (test automation playground)",
    description: {
      en: "A collection of example pages (forms, dropdowns, alerts, iframes and more) for practising web testing and automation.",
      bn: "Form, Dropdown, Alert, iframe সহ বিভিন্ন উদাহরণ Page-এর সংগ্রহ, যেখানে Web Testing ও Automation অনুশীলন করা যায়।",
    },
    category: "automation-testing", topic: "Automation practice", type: "PRACTICE_SITE", language: "EN", difficulty: "BEGINNER",
    provider: "Sauce Labs / Elemental Selenium", isOfficial: false, url: "https://the-internet.herokuapp.com/",
    verifiedAt: "2026-12-16T08:53:00Z", verifyNote: 'Page title "The Internet"',
    lessons: [{ slug: "regression-testing", section: "PRACTICE_SITE" }],
  },
  {
    slug: "practice-software-testing",
    title: "Practice Software Testing (Toolshop)",
    description: {
      en: "A realistic demo web shop built for learning and practising manual testing, API testing and test automation.",
      bn: "Manual Testing, API Testing এবং Test Automation শেখার জন্য তৈরি একটি বাস্তবসম্মত Demo Web Shop।",
    },
    category: "manual-testing", topic: "Testing practice", type: "PRACTICE_SITE", language: "EN", difficulty: "BEGINNER",
    provider: "Practice Software Testing", isOfficial: false, url: "https://practicesoftwaretesting.com/",
    pricing: { status: "FREE", evidence: 'Site describes itself as a "free" web app for practising testing' },
    verifiedAt: "2026-12-16T09:40:00Z", verifyNote: 'Page title "Practice Software Testing - Toolshop - v5.0"',
    lessons: [
      { slug: "regression-testing", section: "PRACTICE_SITE" },
      { slug: "bug-life-cycle", section: "PRACTICE_SITE" },
      { slug: "severity-vs-priority", section: "PRACTICE_SITE" },
    ],
  },
  {
    slug: "saucedemo",
    title: "Swag Labs demo store",
    description: {
      en: "Sauce Labs' demo storefront, widely used for login, cart and checkout test practice.",
      bn: "Sauce Labs-এর Demo Online Store, যা Login, Cart ও Checkout Test অনুশীলনে বহুল ব্যবহৃত।",
    },
    category: "automation-testing", topic: "Automation practice", type: "PRACTICE_SITE", language: "EN", difficulty: "BEGINNER",
    provider: "Sauce Labs", isOfficial: false, url: "https://www.saucedemo.com/",
    verifiedAt: "2026-12-16T23:26:00Z", verifyNote: 'Page title "Swag Labs"; metadata "Sauce Labs Swag Labs app"',
    lessons: [{ slug: "bug-life-cycle", section: "PRACTICE_SITE" }],
  },
  {
    slug: "restful-booker",
    title: "Restful-Booker practice API",
    description: {
      en: "A deliberately buggy CRUD booking API for learning and practising API testing.",
      bn: "ইচ্ছাকৃতভাবে Bug রাখা একটি CRUD Booking API, যা API Testing শেখা ও অনুশীলনের জন্য তৈরি।",
    },
    category: "api-testing", topic: "API testing practice", type: "PRACTICE_SITE", language: "EN", difficulty: "BEGINNER",
    provider: "Mark Winteringham", isOfficial: false, url: "https://restful-booker.herokuapp.com/",
    pricing: { status: "FREE", evidence: 'Site describes Restful-Booker as a "free" API for practising API testing' },
    verifiedAt: "2026-12-16T15:36:00Z", verifyNote: 'Page title "Welcome to Restful-Booker"',
  },
  {
    slug: "mdn-http-status",
    title: "MDN: HTTP response status codes",
    description: {
      en: "Reference for every HTTP status code class and code, essential when writing API bug reports.",
      bn: "সব HTTP Status Code-এর Reference। API Bug Report লেখার সময় খুবই দরকারি।",
    },
    category: "api-testing", topic: "HTTP status codes", type: "OFFICIAL_DOCS", language: "EN", difficulty: "BEGINNER",
    provider: "MDN Web Docs (Mozilla)", isOfficial: true, url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status", minutes: 20,
    verifiedAt: "2026-12-16T23:32:00Z", verifyNote: 'Page title "HTTP response status codes - HTTP | MDN"',
    lessons: [{ slug: "bug-life-cycle", section: "READ_MORE" }],
  },
  {
    slug: "sqlbolt-joins",
    title: "SQLBolt: Multi-table queries with JOINs",
    description: {
      en: "Interactive SQL lesson with in-browser exercises on joining tables.",
      bn: "Browser-এর ভেতরেই Exercise-সহ Table JOIN করার Interactive SQL লেসন।",
    },
    category: "sql", topic: "SQL JOIN", type: "INTERACTIVE_TUTORIAL", language: "EN", difficulty: "BEGINNER",
    provider: "SQLBolt", isOfficial: false, url: "https://sqlbolt.com/lesson/select_queries_with_joins", minutes: 20,
    verifiedAt: "2026-12-16T14:42:00Z", verifyNote: 'Page title "SQL Lesson 6: Multi-table queries with JOINs"; has exercises',
  },
  {
    slug: "postgresql-tutorial-joins",
    title: "PostgreSQL tutorial: Joins Between Tables",
    description: {
      en: "Official PostgreSQL tutorial on inner, outer and self joins with example tables and results.",
      bn: "Inner, Outer ও Self Join নিয়ে PostgreSQL-এর অফিসিয়াল Tutorial, উদাহরণ Table ও Result সহ।",
    },
    category: "database-testing", topic: "SQL JOIN", type: "OFFICIAL_DOCS", language: "EN", difficulty: "INTERMEDIATE",
    provider: "PostgreSQL Global Development Group", isOfficial: true, url: "https://www.postgresql.org/docs/current/tutorial-join.html", minutes: 20,
    verifiedAt: "2026-12-16T08:20:00Z", verifyNote: 'Page title "2.6. Joins Between Tables"',
  },
  {
    slug: "owasp-top-ten",
    title: "OWASP Top 10",
    description: {
      en: "The reference standard for the most critical web application security risks. The current edition is the OWASP Top 10 2025.",
      bn: "Web Application-এর সবচেয়ে গুরুত্বপূর্ণ Security Risk-এর Reference Standard। সর্বশেষ সংস্করণ OWASP Top 10 2025।",
    },
    category: "security-testing", topic: "OWASP Top 10", type: "OFFICIAL_DOCS", language: "EN", difficulty: "INTERMEDIATE",
    provider: "OWASP Foundation", isOfficial: true, url: "https://owasp.org/www-project-top-ten/", minutes: 30,
    verifiedAt: "2026-12-17T03:35:00Z", verifyNote: 'Page title "OWASP Top 10 | OWASP Foundation"; latest edition 2025',
  },
  {
    slug: "portswigger-web-security-academy",
    title: "PortSwigger Web Security Academy",
    description: {
      en: "Online web security training with interactive labs, run by PortSwigger. Requires an account.",
      bn: "PortSwigger পরিচালিত Interactive Lab-সহ Online Web Security Training। Account খুলতে হয়।",
    },
    category: "security-testing", topic: "Web security labs", type: "INTERACTIVE_TUTORIAL", language: "EN", difficulty: "INTERMEDIATE",
    provider: "PortSwigger", isOfficial: false, url: "https://portswigger.net/web-security",
    pricing: { status: "FREE", evidence: 'Page says the Academy is "100% free"' },
    verifiedAt: "2026-12-16T22:32:00Z", verifyNote: 'Page title "Web Security Academy: Free Online Training from PortSwigger"',
  },
  {
    slug: "w3c-wcag-overview",
    title: "W3C: WCAG 2 Overview",
    description: {
      en: "W3C's introduction to the Web Content Accessibility Guidelines (2.0, 2.1 and 2.2), the basis of accessibility testing.",
      bn: "Web Content Accessibility Guidelines (2.0, 2.1, 2.2)-এর W3C পরিচিতি, যা Accessibility Testing-এর ভিত্তি।",
    },
    category: "accessibility-testing", topic: "WCAG", type: "OFFICIAL_DOCS", language: "EN", difficulty: "BEGINNER",
    provider: "W3C Web Accessibility Initiative", isOfficial: true, url: "https://www.w3.org/WAI/standards-guidelines/wcag/", minutes: 15,
    verifiedAt: "2026-12-16T06:06:00Z", verifyNote: 'Page title "WCAG 2 Overview"',
  },
  {
    slug: "mdn-javascript-guide",
    title: "MDN: JavaScript Guide",
    description: {
      en: "MDN's guided overview of the JavaScript language, a good base before writing Playwright tests in JavaScript or TypeScript.",
      bn: "JavaScript ভাষার ধাপে ধাপে পরিচিতি। JavaScript বা TypeScript-এ Playwright Test লেখার আগে ভালো ভিত্তি।",
    },
    category: "javascript", topic: "JavaScript basics", type: "OFFICIAL_DOCS", language: "EN", difficulty: "BEGINNER",
    provider: "MDN Web Docs (Mozilla)", isOfficial: true, url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
    verifiedAt: "2026-12-17T01:27:00Z", verifyNote: 'Page title "JavaScript Guide - JavaScript | MDN"',
  },
  {
    slug: "grafana-k6-docs",
    title: "Grafana k6 documentation",
    description: {
      en: "Documentation for k6, an open-source performance and load testing tool.",
      bn: "Open-source Performance ও Load Testing Tool k6-এর Documentation।",
    },
    category: "performance-testing", topic: "Load testing", type: "OFFICIAL_DOCS", language: "EN", difficulty: "INTERMEDIATE",
    provider: "Grafana Labs", isOfficial: true, url: "https://grafana.com/docs/k6/latest/",
    verifiedAt: "2026-12-16T11:26:00Z", verifyNote: 'Page title "Grafana k6 | Grafana k6 documentation"',
  },
  {
    slug: "agile-manifesto",
    title: "Manifesto for Agile Software Development",
    description: {
      en: "The original four values and twelve principles behind agile teams, the context for agile testing.",
      bn: "Agile Team-এর মূল চারটি Value ও বারোটি Principle, যা Agile Testing বোঝার প্রেক্ষাপট।",
    },
    category: "agile-testing", topic: "Agile values", type: "ARTICLE", language: "EN", difficulty: "BEGINNER",
    provider: "agilemanifesto.org", isOfficial: true, url: "https://agilemanifesto.org/", minutes: 5,
    verifiedAt: "2026-12-16T04:21:00Z", verifyNote: 'Page title "Manifesto for Agile Software Development"',
  },
];
