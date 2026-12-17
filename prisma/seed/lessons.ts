// Pilot bilingual lessons for Phase A. Each follows the fixed 10-part structure.
type B = { en: string; bn: string };

export type LessonSeed = {
  slug: string;
  titleEn: string;
  titleBn: string;
  difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  minutes: number;
  terms: string[]; // glossary terms, in display order
  definitionEn: string;
  explanationBn: string;
  explanationEn: string;
  practicalExampleBn: string;
  industryUseCase: B;
  commonMistakes: B[];
  interviewQuestions: { qEn: string; qBn: string; aEn: string; aBn: string }[];
  practicalAssignment: B & { steps: B[] };
  summary: B;
  seoDescription: B;
};

export const moduleSeed = {
  slug: "manual-testing-foundations",
  titleEn: "Manual Testing Foundations",
  titleBn: "Manual Testing-এর ভিত্তি",
  summaryEn: "Core ideas every SQA engineer uses daily: how defects are tracked, judged and kept from coming back.",
  summaryBn: "প্রত্যেক SQA Engineer প্রতিদিন যে মৌলিক বিষয়গুলো ব্যবহার করেন: Defect কীভাবে Track, মূল্যায়ন এবং পুনরায় ঘটা থেকে আটকানো হয়।",
};

export const lessons: LessonSeed[] = [
  // ───────────────────────────── Regression Testing
  {
    slug: "regression-testing",
    titleEn: "Regression Testing",
    titleBn: "Regression Testing",
    difficulty: "BEGINNER",
    minutes: 20,
    terms: ["Regression Testing", "Retesting", "Test Suite", "Smoke Testing", "Test Automation", "CI/CD"],
    definitionEn:
      "Regression Testing is a type of software testing that verifies that previously developed and tested functionality still works correctly after the software has been changed, for example by a bug fix, a new feature, a configuration change or a library upgrade.",
    explanationBn:
      "ধরুন একটি App-এ আগে থেকে Login, Course Enroll এবং Payment ঠিকমতো কাজ করছিল। এখন Developer নতুন একটি 'Coupon Code' Feature যোগ করলেন। নতুন Feature ঠিক আছে কি না সেটা তো দেখবেনই, কিন্তু সাথে এটাও নিশ্চিত হতে হবে যে এই Change-এর কারণে আগের Login, Enroll বা Payment ভেঙে যায়নি।\n\nএই 'আগে যা কাজ করত, এখনো কাজ করছে তো?' প্রশ্নের উত্তর খোঁজাই Regression Testing। Software-এ একটি ছোট Change-ও অনেক সময় অপ্রত্যাশিত জায়গায় সমস্যা তৈরি করে, কারণ Code-এর বিভিন্ন অংশ একে অপরের সাথে যুক্ত। Regression Testing সেই লুকানো Side Effect ধরে ফেলে।",
    explanationEn:
      "Software is a web of connected modules. A change in one place (a shared function, a database column, a CSS class, a dependency version) can break behaviour somewhere that nobody touched. These unintended breakages are called regressions.\n\nRegression Testing is the safety net. Teams keep a regression suite: a curated set of test cases covering critical business flows and areas with a history of defects. After each change, the suite is run in full or in part.\n\nThere are three common strategies: retest all (run the entire suite, safest but slowest), selective regression (run tests related to the changed areas, chosen by impact analysis) and priority-based regression (run the highest-risk tests first). Because the same tests run on every release, regression suites are the best candidates for `Test Automation` inside a `CI/CD` pipeline.",
    practicalExampleBn:
      "একটি Bangladeshi EdTech Platform-এ Developer 'Course Price'-এ ১৫% ভ্যাট যোগ করার Change করলেন।\n\nRetesting: Course Page-এ ভ্যাটসহ সঠিক দাম দেখাচ্ছে কি না দেখলেন। ঠিক আছে।\n\nRegression Testing: এবার আগের Feature-গুলো চেক করলেন। দেখা গেল Free Course-এ Enroll করতে গেলে এখন '৳0.00 + VAT' দেখিয়ে Payment Page-এ নিয়ে যাচ্ছে, অথচ আগে সরাসরি Enroll হয়ে যেত। ভ্যাটের Change-টি Free Course-এর Flow ভেঙে দিয়েছে। এটাই একটি Regression Bug।\n\nশিক্ষা: শুধু Change করা জায়গা দেখলে এই Bug ধরা পড়ত না। Regression Suite-এ 'Free Course Enrollment' Test Case থাকার কারণেই এটি Production-এ যাওয়ার আগে ধরা পড়েছে।",
    industryUseCase: {
      en: "In a FinTech mobile wallet, every release runs an automated regression suite before deployment: login with OTP, balance check, send money, cash-out, bill payment and transaction history. A change to the currency-formatting library once caused the transaction history to show amounts without the decimal point. The nightly regression run in CI flagged it, and the release was held before customers saw incorrect balances.",
      bn: "একটি FinTech Mobile Wallet-এ প্রতিটি Release-এর আগে Automated Regression Suite চালানো হয়: OTP দিয়ে Login, Balance Check, Send Money, Cash Out, Bill Payment এবং Transaction History। একবার Currency Format করার Library Update করার পর Transaction History-তে দশমিক ছাড়া টাকার পরিমাণ দেখাতে শুরু করে। CI-তে রাতের Regression Run এটি ধরে ফেলে, ফলে Customer ভুল Balance দেখার আগেই Release আটকে দেওয়া হয়।",
    },
    commonMistakes: [
      {
        en: "Testing only the changed feature and skipping connected areas.",
        bn: "শুধু যে Feature-এ Change হয়েছে সেটাই Test করা, এর সাথে যুক্ত অন্য অংশগুলো বাদ দেওয়া।",
      },
      {
        en: "Confusing Retesting with Regression Testing. Retesting confirms a specific fix; regression checks that nothing else broke.",
        bn: "Retesting আর Regression Testing-কে এক মনে করা। Retesting নির্দিষ্ট Fix নিশ্চিত করে, আর Regression দেখে অন্য কিছু ভেঙেছে কি না।",
      },
      {
        en: "Never updating the regression suite, so it keeps outdated tests and misses new critical flows.",
        bn: "Regression Suite কখনো Update না করা, ফলে পুরোনো অপ্রয়োজনীয় Test থেকে যায় আর নতুন গুরুত্বপূর্ণ Flow বাদ পড়ে।",
      },
      {
        en: "Running the full suite manually every time instead of automating stable, repetitive tests.",
        bn: "Stable ও বারবার চালানো Test-গুলো Automate না করে প্রতিবার পুরো Suite হাতে চালানো।",
      },
    ],
    interviewQuestions: [
      {
        qEn: "What is the difference between Retesting and Regression Testing?",
        qBn: "Retesting আর Regression Testing-এর মধ্যে পার্থক্য কী?",
        aEn: "Retesting re-runs the failed test cases to confirm that a specific defect is fixed. Regression Testing runs a broader set of previously passed tests to make sure the fix or change did not break anything else. Retesting is planned for specific defects; regression focuses on side effects and is a strong candidate for automation.",
        aBn: "Retesting-এ আগের Failed Test Case আবার চালিয়ে দেখা হয় নির্দিষ্ট Bug-টি Fix হয়েছে কি না। Regression Testing-এ আগের Passed Test-গুলোর বড় একটি অংশ চালিয়ে দেখা হয় Change-এর কারণে অন্য কিছু ভেঙেছে কি না। Retesting নির্দিষ্ট Defect-কেন্দ্রিক, আর Regression Side Effect খোঁজে এবং Automation-এর জন্য বেশি উপযুক্ত।",
      },
      {
        qEn: "How do you decide which test cases go into a regression suite?",
        qBn: "Regression Suite-এ কোন Test Case রাখবেন তা কীভাবে ঠিক করেন?",
        aEn: "I include critical business flows (login, payment, checkout), features used most by customers, areas with a history of defects, integration points between modules, and tests for previously fixed high-severity bugs. I review the suite each release and remove obsolete cases.",
        aBn: "আমি রাখি Business-এর গুরুত্বপূর্ণ Flow (Login, Payment, Checkout), যে Feature Customer সবচেয়ে বেশি ব্যবহার করেন, যেসব জায়গায় আগে বারবার Bug পাওয়া গেছে, Module-গুলোর Integration Point এবং আগে Fix হওয়া High Severity Bug-এর Test। প্রতি Release-এ Suite Review করে পুরোনো অপ্রয়োজনীয় Case বাদ দিই।",
      },
      {
        qEn: "You have one day before release and 800 regression cases. What do you do?",
        qBn: "Release-এর আগে মাত্র একদিন সময়, আর Regression Case ৮০০টি। আপনি কী করবেন?",
        aEn: "I would do impact analysis with the developers to find the changed and connected areas, then run priority-based regression: P1 critical flows first, then cases for the impacted modules, then the rest if time allows. I would run automated cases in parallel and clearly report which areas were not covered, so the release decision is made with known risk.",
        aBn: "প্রথমে Developer-দের সাথে Impact Analysis করে Change হওয়া ও সংযুক্ত অংশ চিহ্নিত করব। তারপর Priority-based Regression চালাব: আগে P1 Critical Flow, তারপর Impacted Module-এর Case, সময় থাকলে বাকিগুলো। Automated Case Parallel-এ চালাব এবং কোন অংশ Cover করা যায়নি তা স্পষ্টভাবে Report করব, যাতে Release-এর সিদ্ধান্ত জানা Risk নিয়ে নেওয়া হয়।",
      },
    ],
    practicalAssignment: {
      en: "Build a small regression suite for an online course platform where a 'discount coupon' feature has just been added.",
      bn: "একটি Online Course Platform-এ সদ্য 'Discount Coupon' Feature যোগ হয়েছে। এর জন্য একটি ছোট Regression Suite তৈরি করুন।",
      steps: [
        { en: "List the existing features that could be affected by the coupon change (pricing, checkout, invoice, free courses, refunds).", bn: "Coupon Change-এর কারণে প্রভাবিত হতে পারে এমন আগের Feature-গুলোর তালিকা করুন (Pricing, Checkout, Invoice, Free Course, Refund)।" },
        { en: "Write at least 8 regression test cases with ID, title, steps, expected result and priority (P1–P3).", bn: "কমপক্ষে ৮টি Regression Test Case লিখুন: ID, Title, Steps, Expected Result এবং Priority (P1–P3) সহ।" },
        { en: "Mark which cases you would automate first, and explain why in one line each.", bn: "কোন Case-গুলো প্রথমে Automate করবেন তা চিহ্নিত করুন এবং প্রতিটির কারণ এক লাইনে লিখুন।" },
        { en: "Write a one-paragraph test summary as if 2 of the cases failed.", bn: "ধরে নিন ২টি Case Fail করেছে। এমন অবস্থায় এক অনুচ্ছেদের একটি Test Summary লিখুন।" },
      ],
    },
    summary: {
      en: "Regression Testing protects existing functionality after every change. Keep a focused, up-to-date regression suite built around critical flows and risky areas, run it on every release, choose cases by impact and priority when time is short, and automate the stable parts in CI/CD.",
      bn: "প্রতিটি Change-এর পর আগের Functionality ঠিক রাখাই Regression Testing-এর কাজ। গুরুত্বপূর্ণ Flow ও ঝুঁকিপূর্ণ অংশ নিয়ে একটি গোছানো, Updated Regression Suite রাখুন, প্রতিটি Release-এ চালান, সময় কম থাকলে Impact ও Priority দেখে Case বাছাই করুন, আর Stable অংশগুলো CI/CD-তে Automate করুন।",
    },
    seoDescription: {
      en: "Learn Regression Testing with clear English definitions, Bangla explanations, real FinTech and EdTech examples and interview questions.",
      bn: "সহজ বাংলা ব্যাখ্যা, বাস্তব FinTech ও EdTech উদাহরণ এবং Interview Question-সহ Regression Testing শিখুন।",
    },
  },

  // ───────────────────────────── Bug Life Cycle
  {
    slug: "bug-life-cycle",
    titleEn: "Bug Life Cycle",
    titleBn: "Bug Life Cycle",
    difficulty: "BEGINNER",
    minutes: 20,
    terms: ["Bug", "Bug Life Cycle", "Bug Report", "Retesting", "Reproducibility", "Root Cause Analysis"],
    definitionEn:
      "The Bug Life Cycle (Defect Life Cycle) is the defined sequence of states that a defect passes through from the moment it is reported until it is closed. Typical states are New, Assigned, Open, Fixed, Retest, Verified, Closed and Reopened, plus side states such as Rejected, Duplicate, Deferred and Not Reproducible.",
    explanationBn:
      "একটি Bug পাওয়ার পর সেটা শুধু 'আছে' বা 'নেই' এমন নয়। Bug-টি কে খুঁজে পেলেন, কে Fix করছেন, Fix হয়েছে কি না, আবার যাচাই হয়েছে কি না, এই প্রতিটি অবস্থা Track করতে হয়। এই অবস্থাগুলোর ধারাবাহিক যাত্রাকেই Bug Life Cycle বলে।\n\nসাধারণ যাত্রা: Tester Bug পেয়ে Report করেন (New) → Lead একজন Developer-কে দেন (Assigned) → Developer কাজ শুরু করেন (Open) → Fix করেন (Fixed) → Tester আবার যাচাই করেন (Retest) → ঠিক থাকলে Verified, তারপর Closed। যদি Retest-এ Bug আবার পাওয়া যায়, তাহলে Reopened হয়ে আবার Developer-এর কাছে ফেরত যায়।\n\nএই Status-গুলো Jira-এর মতো Tool-এ রাখা হয়, যাতে পুরো Team এক নজরে বুঝতে পারে কোন Bug কোথায় আটকে আছে।",
    explanationEn:
      "A clear life cycle gives everyone on the team the same picture of every defect: who owns it, what happens next and whether it is safe to release.\n\nThe main path is New → Assigned → Open → Fixed → Retest → Verified → Closed. If retesting fails, the defect goes to Reopened and returns to the developer. Side states handle real-world outcomes: Rejected (not a bug, works as designed), Duplicate (already reported), Deferred (valid, but fixed in a later release by agreement) and Not Reproducible (the developer cannot recreate it with the given steps).\n\nExact names differ between companies and tools such as Jira, Azure DevOps or ClickUp, so always learn your team's workflow. What matters is that each transition has an owner and a rule; for example, only the tester who verified the fix should move it to Closed.",
    practicalExampleBn:
      "একটি EdTech Platform-এ Student Quiz Submit করার পর Result Page-এ সবসময় '০/১০' দেখাচ্ছে।\n\n১. Tester Bug Report লিখলেন: Title, Steps, Expected (সঠিক Score), Actual (সবসময় ০), Browser, Screenshot। Status: New।\n২. QA Lead Report দেখে Backend Developer রাহাতকে দিলেন। Status: Assigned।\n৩. রাহাত কাজ শুরু করলেন। Status: Open।\n৪. তিনি দেখলেন Score হিসাব করার API-তে Answer ID-এর Data Type ভুল ছিল। Fix করে Staging-এ Deploy করলেন। Status: Fixed।\n৫. Tester একই Steps দিয়ে আবার Test করলেন এবং পাশাপাশি অন্য Quiz-গুলোও চেক করলেন। Status: Retest।\n৬. সঠিক Score আসছে। Status: Verified → Closed।\n\nযদি ধাপ ৫-এ দেখা যেত Multiple Choice Quiz ঠিক হয়েছে কিন্তু True/False Quiz-এ এখনো ০ আসছে, তাহলে Status হতো Reopened।",
    industryUseCase: {
      en: "In a payment gateway team, every Critical defect found in production follows an expedited life cycle: it is Assigned within 30 minutes, fixed as a hotfix, retested on staging with the original transaction data, verified in production after deployment, and only then Closed with a linked root cause analysis. The defect history in the tracker becomes evidence for audits and post-incident reviews.",
      bn: "একটি Payment Gateway Team-এ Production-এ পাওয়া প্রতিটি Critical Defect দ্রুত Life Cycle অনুসরণ করে: ৩০ মিনিটের মধ্যে Assign হয়, Hotfix হিসেবে Fix হয়, আসল Transaction Data দিয়ে Staging-এ Retest হয়, Deploy-এর পর Production-এ Verify হয় এবং Root Cause Analysis যুক্ত করার পরেই Closed হয়। Tracker-এ থাকা এই Defect History পরে Audit ও Incident Review-তে প্রমাণ হিসেবে কাজে লাগে।",
    },
    commonMistakes: [
      { en: "Closing a bug without retesting it in the correct environment and build.", bn: "সঠিক Environment ও Build-এ Retest না করেই Bug Close করে দেওয়া।" },
      { en: "Reopening a bug for a different problem instead of filing a new, linked bug.", bn: "ভিন্ন সমস্যার জন্য নতুন Linked Bug না খুলে পুরোনো Bug Reopen করে ফেলা।" },
      { en: "Writing vague reports, which leads to 'Not Reproducible' and wasted cycles.", bn: "অস্পষ্ট Bug Report লেখা, যার ফলে 'Not Reproducible' হয় এবং সময় নষ্ট হয়।" },
      { en: "Arguing in comments instead of discussing a Rejected bug with evidence and the requirement.", bn: "Rejected Bug নিয়ে Requirement ও প্রমাণসহ আলোচনা না করে Comment-এ তর্ক করা।" },
    ],
    interviewQuestions: [
      {
        qEn: "Explain the Bug Life Cycle you have worked with.",
        qBn: "আপনি যে Bug Life Cycle নিয়ে কাজ করেছেন সেটি ব্যাখ্যা করুন।",
        aEn: "In my team a bug moves New → Assigned → Open → Fixed → Retest → Verified → Closed. If retest fails it goes to Reopened. We also use Rejected, Duplicate, Deferred and Not Reproducible. Only QA can move a bug to Verified or Closed, and every Reopened bug needs a comment with new evidence.",
        aBn: "আমাদের Team-এ Bug চলে New → Assigned → Open → Fixed → Retest → Verified → Closed ধারায়। Retest-এ Fail করলে Reopened হয়। এছাড়া Rejected, Duplicate, Deferred এবং Not Reproducible Status-ও ব্যবহার করি। শুধু QA Bug-কে Verified বা Closed করতে পারে, আর প্রতিটি Reopened Bug-এ নতুন প্রমাণসহ Comment দিতে হয়।",
      },
      {
        qEn: "A developer marks your bug 'Not Reproducible'. What do you do?",
        qBn: "Developer আপনার Bug-কে 'Not Reproducible' করে দিলেন। আপনি কী করবেন?",
        aEn: "I try to reproduce it again on the latest build, note the exact environment, data and account, and record a video or console and network logs. If it still happens I add the evidence and reopen it, or sit with the developer to reproduce it together. If I cannot reproduce it either, I agree to close it with a note to watch for it.",
        aBn: "Latest Build-এ আবার Reproduce করার চেষ্টা করব, Environment, Test Data ও Account ঠিকঠাক লিখে রাখব, Video বা Console ও Network Log নেব। এখনো ঘটলে প্রমাণসহ Reopen করব অথবা Developer-এর সাথে বসে একসাথে Reproduce করব। আমিও Reproduce করতে না পারলে নজরে রাখার Note দিয়ে Close করতে রাজি হব।",
      },
      {
        qEn: "What is the difference between Deferred and Rejected?",
        qBn: "Deferred আর Rejected-এর মধ্যে পার্থক্য কী?",
        aEn: "Deferred means the bug is valid but the team agreed to fix it in a later release, usually because it is low priority or risky to change now. Rejected means it is not a defect, for example the behaviour matches the requirement or the report was a misunderstanding.",
        aBn: "Deferred মানে Bug-টি সত্যিই আছে, কিন্তু Team একমত হয়েছে যে পরের কোনো Release-এ Fix করা হবে, সাধারণত Priority কম বা এখন Change করা ঝুঁকিপূর্ণ বলে। Rejected মানে এটি আসলে Defect নয়, যেমন আচরণটি Requirement অনুযায়ীই আছে অথবা Report-এ ভুল বোঝাবুঝি ছিল।",
      },
    ],
    practicalAssignment: {
      en: "Simulate a full bug life cycle for a real defect you find on a practice website.",
      bn: "একটি Practice Website-এ নিজে একটি Bug খুঁজে তার পুরো Life Cycle Simulate করুন।",
      steps: [
        { en: "Find one defect on a demo/practice site and write a complete bug report (title, steps, expected, actual, environment, severity, priority, evidence).", bn: "কোনো Demo বা Practice Site-এ একটি Defect খুঁজে সম্পূর্ণ Bug Report লিখুন (Title, Steps, Expected, Actual, Environment, Severity, Priority, প্রমাণ)।" },
        { en: "Draw the life cycle as a diagram with all main and side states.", bn: "সব Main ও Side State সহ Life Cycle-টি একটি Diagram হিসেবে আঁকুন।" },
        { en: "Write the comment you would add at each transition (Assigned, Fixed, Retest, Reopened, Closed).", bn: "প্রতিটি পরিবর্তনে (Assigned, Fixed, Retest, Reopened, Closed) আপনি কী Comment লিখতেন তা লিখুন।" },
        { en: "Write one scenario where the bug would be Deferred and explain who should agree to that.", bn: "এমন একটি পরিস্থিতি লিখুন যেখানে Bug-টি Deferred হবে, এবং কারা এতে সম্মতি দেবেন তা ব্যাখ্যা করুন।" },
      ],
    },
    summary: {
      en: "The Bug Life Cycle tracks each defect from New to Closed, with Reopened when a fix fails and side states such as Rejected, Duplicate, Deferred and Not Reproducible. Clear reports, clear ownership at each step and proper retesting keep the cycle short and releases safe.",
      bn: "Bug Life Cycle প্রতিটি Defect-কে New থেকে Closed পর্যন্ত Track করে। Fix কাজ না করলে Reopened হয়, আর আছে Rejected, Duplicate, Deferred ও Not Reproducible-এর মতো Side State। স্পষ্ট Bug Report, প্রতিটি ধাপে নির্দিষ্ট দায়িত্ব এবং সঠিক Retesting এই Cycle-কে ছোট রাখে আর Release নিরাপদ করে।",
    },
    seoDescription: {
      en: "Understand every state of the Bug Life Cycle with bilingual explanations, EdTech and payment examples, and interview answers.",
      bn: "দ্বিভাষিক ব্যাখ্যা, EdTech ও Payment উদাহরণ এবং Interview উত্তরসহ Bug Life Cycle-এর প্রতিটি ধাপ বুঝুন।",
    },
  },

  // ───────────────────────────── Severity vs Priority
  {
    slug: "severity-vs-priority",
    titleEn: "Severity vs Priority",
    titleBn: "Severity বনাম Priority",
    difficulty: "BEGINNER",
    minutes: 15,
    terms: ["Severity", "Priority", "Bug", "Bug Report", "Hotfix", "Production"],
    definitionEn:
      "Severity is the degree of impact a defect has on the functionality, data or stability of the system. Priority is the order and urgency in which a defect should be fixed, based on business needs. Severity is a technical assessment usually set by QA; priority is a business decision usually set by the product owner or project manager.",
    explanationBn:
      "Severity প্রশ্ন করে: 'Bug-টি System-এর কতটা ক্ষতি করছে?' আর Priority প্রশ্ন করে: 'এটা কত তাড়াতাড়ি ঠিক করতে হবে?'\n\nদুটো প্রায়ই একসাথে চলে, কিন্তু সবসময় নয়। যেমন, বছরে একবার ব্যবহৃত একটি Report Page Crash করছে: Severity বেশি (Crash), কিন্তু Priority কম (কেউ এখন ব্যবহার করছে না)। আবার Home Page-এ কোম্পানির নামের বানান ভুল: Severity কম (কিছুই ভাঙেনি), কিন্তু Priority বেশি (সবাই দেখছে, Brand-এর সুনাম জড়িত)।\n\nসাধারণত Severity-র মাত্রা: Critical, Major, Minor, Trivial। Priority-র মাত্রা: P1 (এখনই), P2 (এই Release-এ), P3 (পরে করলেও চলবে)।",
    explanationEn:
      "Separating the two lets a team talk precisely. Severity is fairly stable: a crash is a crash. Priority can change with context such as a demo tomorrow, a regulatory deadline, or the number of affected users.\n\nCommon severity levels are Critical (system down, data loss, security breach, no workaround), Major (an important feature broken, workaround is difficult), Minor (limited impact, easy workaround) and Trivial (cosmetic). Common priority levels are P1/High (fix immediately or before release), P2/Medium (fix in the current release) and P3/Low (fix when time allows).\n\nThe four combinations are worth memorising for interviews: high severity + high priority (payment fails for all users), high severity + low priority (crash in a rarely used legacy screen), low severity + high priority (wrong logo or price typo on the landing page), and low severity + low priority (minor alignment issue on a settings page).",
    practicalExampleBn:
      "একটি Mobile Financial Service (MFS) App-এ চারটি Bug পাওয়া গেল:\n\n১. 'Send Money' করলে টাকা কাটছে কিন্তু প্রাপকের কাছে যাচ্ছে না। → Severity: Critical, Priority: P1। এখনই Hotfix দরকার।\n\n২. পুরোনো 'Statement Download (2019)' অপশনে ক্লিক করলে App Crash করছে, যা প্রায় কেউ ব্যবহার করে না। → Severity: Major, Priority: P3।\n\n৩. ঈদের Campaign Banner-এ Cashback '১০%'-এর জায়গায় '১০০%' লেখা। → Severity: Minor (কোনো Function ভাঙেনি), Priority: P1 (Customer বিভ্রান্ত হবে, আর্থিক ও আইনি ঝুঁকি)।\n\n৪. Settings Page-এ একটি Icon ২ Pixel সরে আছে। → Severity: Trivial, Priority: P3।",
    industryUseCase: {
      en: "During a release triage meeting, QA presents open defects with severity already assigned. The product owner sets priority by weighing user impact, revenue, deadlines and risk. The team agrees that every P1 must be fixed before release, P2 items need product owner sign-off to defer, and P3 items move to the backlog. Clear severity labels from QA make this meeting short and objective.",
      bn: "Release Triage Meeting-এ QA Severity-সহ Open Defect-গুলো উপস্থাপন করেন। Product Owner User-এর উপর প্রভাব, Revenue, Deadline ও Risk বিবেচনা করে Priority ঠিক করেন। Team একমত হয় যে সব P1 Release-এর আগে Fix হবে, P2 পিছিয়ে দিতে Product Owner-এর অনুমোদন লাগবে, আর P3 Backlog-এ যাবে। QA-এর দেওয়া স্পষ্ট Severity এই Meeting-কে ছোট ও বস্তুনিষ্ঠ রাখে।",
    },
    commonMistakes: [
      { en: "Marking every bug Critical to get it fixed faster. It destroys trust in QA's severity labels.", bn: "দ্রুত Fix করানোর জন্য সব Bug-কে Critical দেওয়া। এতে QA-এর Severity-র উপর Team-এর আস্থা নষ্ট হয়।" },
      { en: "Assuming high severity always means high priority.", bn: "ধরে নেওয়া যে High Severity মানেই সবসময় High Priority।" },
      { en: "Setting priority alone without the product owner, even though priority is a business decision.", bn: "Priority Business-এর সিদ্ধান্ত হওয়া সত্ত্বেও Product Owner-কে ছাড়া নিজে নিজে Priority ঠিক করে ফেলা।" },
      { en: "Not updating priority when context changes, such as a launch date or an affected key client.", bn: "পরিস্থিতি বদলালে (যেমন Launch Date বা বড় কোনো Client প্রভাবিত হলে) Priority Update না করা।" },
    ],
    interviewQuestions: [
      {
        qEn: "Give an example of a low severity, high priority bug.",
        qBn: "Low Severity কিন্তু High Priority-র একটি Bug-এর উদাহরণ দিন।",
        aEn: "A spelling mistake in the company name or a wrong price on the landing page. Nothing is functionally broken, so severity is low, but every visitor sees it and it affects brand trust or could mislead customers, so it must be fixed immediately.",
        aBn: "Landing Page-এ কোম্পানির নামের বানান ভুল বা ভুল দাম দেখানো। কোনো Function ভাঙেনি বলে Severity কম, কিন্তু প্রত্যেক Visitor এটি দেখছে এবং Brand-এর আস্থা নষ্ট বা Customer বিভ্রান্ত হতে পারে, তাই এখনই Fix করা দরকার।",
      },
      {
        qEn: "Who decides severity and who decides priority?",
        qBn: "Severity আর Priority কে ঠিক করেন?",
        aEn: "QA usually sets severity because it is a technical judgement of impact. The product owner or project manager sets priority because it depends on business goals, deadlines and customers. In practice both are discussed in triage, and QA can recommend a priority with reasons.",
        aBn: "Severity সাধারণত QA ঠিক করেন, কারণ এটি প্রভাবের Technical মূল্যায়ন। Priority ঠিক করেন Product Owner বা Project Manager, কারণ এটি Business-এর লক্ষ্য, Deadline ও Customer-এর উপর নির্ভর করে। বাস্তবে দুটোই Triage-এ আলোচনা হয়, এবং QA কারণসহ Priority সুপারিশ করতে পারেন।",
      },
      {
        qEn: "Can priority change while severity stays the same? Give an example.",
        qBn: "Severity একই থেকে কি Priority বদলাতে পারে? উদাহরণ দিন।",
        aEn: "Yes. An export-to-PDF crash might be Major severity and P3 today because few users export. If a large client signs up next week and depends on that export, the priority becomes P1 while the severity is still Major.",
        aBn: "হ্যাঁ। PDF Export করলে Crash হওয়া একটি Bug আজ Major Severity আর P3 হতে পারে, কারণ খুব কম User Export করেন। পরের সপ্তাহে যদি এমন একটি বড় Client যুক্ত হয় যাদের এই Export দরকার, তাহলে Priority হয়ে যাবে P1, যদিও Severity তখনো Major-ই থাকবে।",
      },
    ],
    practicalAssignment: {
      en: "Classify a list of defects by severity and priority and defend your decisions.",
      bn: "কিছু Defect-কে Severity ও Priority অনুযায়ী শ্রেণিবিন্যাস করুন এবং আপনার সিদ্ধান্তের যুক্তি দিন।",
      steps: [
        { en: "Write 8 realistic defects for an EdTech app (enrollment, video player, quiz, certificate, payment, profile, notifications, admin).", bn: "একটি EdTech App-এর জন্য ৮টি বাস্তবসম্মত Defect লিখুন (Enrollment, Video Player, Quiz, Certificate, Payment, Profile, Notification, Admin)।" },
        { en: "Assign severity (Critical/Major/Minor/Trivial) and priority (P1/P2/P3) to each.", bn: "প্রতিটিতে Severity (Critical/Major/Minor/Trivial) ও Priority (P1/P2/P3) দিন।" },
        { en: "Make sure all four severity-priority combinations appear at least once.", bn: "নিশ্চিত করুন চারটি Severity-Priority Combination-ই অন্তত একবার এসেছে।" },
        { en: "For two defects, describe a change in business context that would change the priority.", bn: "দুটি Defect-এর জন্য লিখুন Business-এর কোন পরিস্থিতি বদলালে Priority বদলে যাবে।" },
      ],
    },
    summary: {
      en: "Severity measures impact on the system and is set mainly by QA; priority measures urgency to fix and is set mainly by the business. They often match but not always. Use honest severity labels, agree priority in triage, and revisit priority when the business context changes.",
      bn: "Severity মাপে System-এর উপর প্রভাব, যা মূলত QA ঠিক করেন। Priority মাপে কত দ্রুত Fix করতে হবে, যা মূলত Business ঠিক করে। দুটো প্রায়ই মেলে, কিন্তু সবসময় নয়। সৎভাবে Severity দিন, Triage-এ আলোচনা করে Priority ঠিক করুন, আর Business-এর পরিস্থিতি বদলালে Priority আবার দেখুন।",
    },
    seoDescription: {
      en: "Severity vs Priority explained in English and Bangla with MFS examples, all four combinations and interview answers.",
      bn: "MFS উদাহরণ, চারটি Combination এবং Interview উত্তরসহ English ও বাংলায় Severity বনাম Priority।",
    },
  },
];
