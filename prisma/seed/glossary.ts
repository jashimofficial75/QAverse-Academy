// Bilingual technical glossary. Technical terms stay in English; Bangla explains them naturally.
export type GlossarySeed = {
  term: string;
  category: string;
  aliases?: string[];
  en: string;
  bn: string;
  exEn?: string;
  exBn?: string;
};

export const glossary: GlossarySeed[] = [
  // ── Testing fundamentals
  {
    term: "Software Testing",
    category: "Manual Testing",
    en: "Software Testing is the process of evaluating a software product to find defects and to check that it meets its specified requirements.",
    bn: "একটি Software ঠিকমতো কাজ করছে কি না, Requirement অনুযায়ী তৈরি হয়েছে কি না এবং এতে কোনো Defect আছে কি না, তা যাচাই করার প্রক্রিয়াকে Software Testing বলে।",
  },
  {
    term: "Quality Assurance",
    category: "Manual Testing",
    aliases: ["QA", "SQA"],
    en: "Quality Assurance is a process-oriented set of activities that prevents defects by improving how software is built and tested.",
    bn: "Quality Assurance (QA) হলো এমন কিছু Process-ভিত্তিক কাজ, যার উদ্দেশ্য Software তৈরির পদ্ধতি উন্নত করে শুরু থেকেই Defect প্রতিরোধ করা। QA শুধু Bug খোঁজা নয়, পুরো Process-এর মান নিশ্চিত করা।",
  },
  {
    term: "Quality Control",
    category: "Manual Testing",
    aliases: ["QC"],
    en: "Quality Control is a product-oriented activity that identifies defects in the finished work product, mainly through testing and reviews.",
    bn: "Quality Control (QC) হলো তৈরি হওয়া Product-এ Defect খুঁজে বের করার কাজ, যা মূলত Testing ও Review-এর মাধ্যমে করা হয়। QA যেখানে Process-কে ঠিক রাখে, QC সেখানে Product-কে যাচাই করে।",
  },
  {
    term: "SDLC",
    category: "Manual Testing",
    aliases: ["Software Development Life Cycle"],
    en: "The Software Development Life Cycle (SDLC) is the structured sequence of phases used to plan, build, test, deploy and maintain software.",
    bn: "SDLC হলো একটি Software-এর পরিকল্পনা থেকে শুরু করে Development, Testing, Deployment এবং Maintenance পর্যন্ত ধাপে ধাপে চলা পুরো প্রক্রিয়া।",
  },
  {
    term: "STLC",
    category: "Manual Testing",
    aliases: ["Software Testing Life Cycle"],
    en: "The Software Testing Life Cycle (STLC) is the sequence of testing activities: requirement analysis, test planning, test case design, environment setup, test execution and test closure.",
    bn: "STLC হলো Testing-এর নিজস্ব ধাপগুলোর ক্রম: Requirement Analysis, Test Planning, Test Case Design, Environment Setup, Test Execution এবং Test Closure। SDLC-এর ভেতরে Testing-এর কাজগুলো এই ধারায় চলে।",
  },
  {
    term: "Requirement",
    category: "Test Management",
    en: "A Requirement is a documented condition or capability that the software must satisfy, such as a feature, rule or performance target.",
    bn: "Requirement হলো Software-কে কী করতে হবে বা কোন শর্ত পূরণ করতে হবে তার লিখিত বিবরণ, যেমন কোনো Feature, Business Rule বা Performance-এর লক্ষ্য।",
  },
  // ── Defects
  {
    term: "Bug",
    category: "Defect Management",
    aliases: ["Defect", "Issue"],
    en: "A Bug (or Defect) is a flaw in the software that causes it to behave differently from the expected result or requirement.",
    bn: "Software যখন Expected Result বা Requirement অনুযায়ী আচরণ করে না, সেই ত্রুটিকে Bug বা Defect বলে। বাংলায় অনেকে একে 'বাগ' বলেন।",
    exEn: "Clicking 'Pay Now' charges the customer twice.",
    exBn: "'Pay Now' বাটনে একবার ক্লিক করলে Customer-এর কাছ থেকে দুইবার টাকা কেটে নেওয়া হচ্ছে।",
  },
  {
    term: "Bug Life Cycle",
    category: "Defect Management",
    aliases: ["Defect Life Cycle"],
    en: "The Bug Life Cycle is the set of states a defect moves through from discovery to closure, such as New, Assigned, Open, Fixed, Retest, Verified, Closed and Reopened.",
    bn: "একটি Bug খুঁজে পাওয়া থেকে শুরু করে বন্ধ (Closed) হওয়া পর্যন্ত যে Status-গুলোর মধ্য দিয়ে যায়, তাকে Bug Life Cycle বলে। যেমন: New → Assigned → Open → Fixed → Retest → Verified → Closed।",
  },
  {
    term: "Severity",
    category: "Defect Management",
    en: "Severity describes how much a defect impacts the functionality or stability of the system. It is usually set by the tester.",
    bn: "একটি Defect System-এর Functionality বা Stability-কে কতটা ক্ষতিগ্রস্ত করছে, সেটাই Severity। সাধারণত Tester এটি নির্ধারণ করেন।",
    exEn: "The app crashes on login: Critical severity.",
    exBn: "Login করার সময় App Crash করলে সেটা Critical Severity।",
  },
  {
    term: "Priority",
    category: "Defect Management",
    en: "Priority describes how soon a defect should be fixed, based on business need. It is usually set by the product owner or project manager.",
    bn: "একটি Defect কত দ্রুত Fix করতে হবে, Business-এর প্রয়োজন অনুযায়ী সেটাই Priority। সাধারণত Product Owner বা Project Manager এটি ঠিক করেন।",
    exEn: "The company logo is misspelled on the home page: low severity, high priority.",
    exBn: "Home Page-এ কোম্পানির Logo-র বানান ভুল: Severity কম, কিন্তু Priority বেশি।",
  },
  {
    term: "Bug Report",
    category: "Defect Management",
    en: "A Bug Report is a document that describes a defect clearly enough for a developer to reproduce and fix it: title, steps to reproduce, expected result, actual result, environment and evidence.",
    bn: "Bug Report হলো এমন একটি Document, যেখানে Defect-টি এমনভাবে লেখা থাকে যাতে Developer সহজে Reproduce করে Fix করতে পারেন। এতে থাকে Title, Steps to Reproduce, Expected Result, Actual Result, Environment এবং Screenshot বা Video-এর মতো প্রমাণ।",
  },
  {
    term: "Reproducibility",
    category: "Defect Management",
    en: "Reproducibility is how reliably a defect can be made to occur again by following the same steps.",
    bn: "একই Steps অনুসরণ করলে একটি Bug কতবার আবার ঘটানো যায়, সেটাই Reproducibility। যেমন: Always, Sometimes (৩ বারে ১ বার) বা Unable to Reproduce।",
  },
  {
    term: "Root Cause Analysis",
    category: "Defect Management",
    aliases: ["RCA"],
    en: "Root Cause Analysis is the investigation of why a defect occurred, so that the underlying cause can be fixed and similar defects prevented.",
    bn: "একটি Defect আসলে কেন ঘটল, তার মূল কারণ খুঁজে বের করার বিশ্লেষণকে Root Cause Analysis (RCA) বলে, যাতে একই ধরনের Defect আর না ঘটে।",
  },
  // ── Test types
  {
    term: "Regression Testing",
    category: "Test Types",
    aliases: ["Regression"],
    en: "Regression Testing verifies that existing functionality still works after software changes.",
    bn: "Software-এ নতুন Feature বা Code Change করার পর আগের Feature-গুলো ঠিকমতো কাজ করছে কি না যাচাই করাকে Regression Testing বলে।",
  },
  {
    term: "Retesting",
    category: "Test Types",
    aliases: ["Confirmation Testing"],
    en: "Retesting (Confirmation Testing) re-runs the failed test cases after a fix to confirm that the specific defect is resolved.",
    bn: "কোনো Bug Fix হওয়ার পর ঠিক সেই Bug-টি সত্যিই ঠিক হয়েছে কি না, আগের Failed Test Case আবার চালিয়ে নিশ্চিত হওয়াকে Retesting বলে।",
  },
  {
    term: "Smoke Testing",
    category: "Test Types",
    aliases: ["Build Verification Testing", "BVT"],
    en: "Smoke Testing is a quick, broad check of the most critical functions to decide whether a new build is stable enough for further testing.",
    bn: "নতুন Build আসার পর সবচেয়ে গুরুত্বপূর্ণ Feature-গুলো দ্রুত চেক করে দেখা যে Build-টি বিস্তারিত Testing-এর উপযুক্ত কি না, একে Smoke Testing বলে।",
  },
  {
    term: "Sanity Testing",
    category: "Test Types",
    en: "Sanity Testing is a narrow, focused check of a specific function or fix to confirm it works before deeper testing.",
    bn: "কোনো নির্দিষ্ট Fix বা ছোট Change-এর পর শুধু সেই অংশটুকু ঠিকমতো কাজ করছে কি না দ্রুত যাচাই করাকে Sanity Testing বলে। এটি Smoke Testing-এর চেয়ে সংকীর্ণ ও কেন্দ্রীভূত।",
  },
  {
    term: "Functional Testing",
    category: "Test Types",
    en: "Functional Testing checks that each feature behaves according to its functional requirements.",
    bn: "প্রতিটি Feature তার Requirement অনুযায়ী ঠিক যা করার কথা তা করছে কি না যাচাই করাকে Functional Testing বলে।",
  },
  {
    term: "Non-Functional Testing",
    category: "Test Types",
    en: "Non-Functional Testing checks qualities such as performance, security, usability and accessibility rather than specific features.",
    bn: "Software কী করে তা নয়, বরং কতটা ভালোভাবে করে (Performance, Security, Usability, Accessibility) তা যাচাই করাকে Non-Functional Testing বলে।",
  },
  {
    term: "Test Automation",
    category: "Automation Testing",
    en: "Test Automation uses scripts and tools to execute tests, compare results and report outcomes without manual effort.",
    bn: "Script ও Tool ব্যবহার করে Test চালানো, Result মিলিয়ে দেখা এবং Report তৈরি করাকে Test Automation বলে। Regression Suite Automate করলে প্রতিটি Release-এ অনেক সময় বাঁচে।",
  },
  // ── Test design & management
  {
    term: "Test Case",
    category: "Test Management",
    en: "A Test Case is a set of preconditions, inputs, steps and expected results designed to verify a specific condition.",
    bn: "একটি নির্দিষ্ট বিষয় যাচাই করার জন্য Precondition, Test Data, Steps এবং Expected Result মিলিয়ে লেখা নির্দেশনাকে Test Case বলে।",
  },
  {
    term: "Test Scenario",
    category: "Test Management",
    en: "A Test Scenario is a high-level description of what to test, usually covering one user goal or feature flow.",
    bn: "কী Test করতে হবে তার উচ্চ-পর্যায়ের (High-level) বর্ণনাকে Test Scenario বলে। যেমন: 'User সফলভাবে Course-এ Enroll করতে পারে'। একটি Scenario থেকে একাধিক Test Case তৈরি হয়।",
  },
  {
    term: "Test Plan",
    category: "Test Management",
    en: "A Test Plan documents the scope, approach, resources, schedule, entry and exit criteria, and risks of a testing effort.",
    bn: "Test Plan হলো এমন একটি Document, যেখানে Testing-এর Scope, Approach, কারা করবে, কবে করবে, Entry ও Exit Criteria এবং Risk লেখা থাকে।",
  },
  {
    term: "Test Suite",
    category: "Test Management",
    en: "A Test Suite is a collection of test cases grouped to be executed together, such as a regression suite.",
    bn: "একসাথে চালানোর জন্য কিছু Test Case-কে একটি দলে রাখলে তাকে Test Suite বলে, যেমন Regression Suite বা Smoke Suite।",
  },
  {
    term: "Expected Result",
    category: "Test Management",
    en: "The Expected Result is the behaviour the software should show for a given input, according to the requirement.",
    bn: "Requirement অনুযায়ী নির্দিষ্ট Input দিলে Software-এর যে আচরণ করার কথা, সেটাই Expected Result।",
  },
  {
    term: "Actual Result",
    category: "Test Management",
    en: "The Actual Result is the behaviour the software really showed during test execution.",
    bn: "Test চালানোর সময় Software আসলে যে আচরণ করেছে, সেটাই Actual Result। Expected আর Actual না মিললে সেটা Defect হতে পারে।",
  },
  {
    term: "Test Coverage",
    category: "Test Management",
    en: "Test Coverage measures how much of the requirements, code or risk areas are exercised by the tests.",
    bn: "Requirement, Code বা ঝুঁকিপূর্ণ অংশের কতটুকু Test দিয়ে যাচাই করা হয়েছে, তার পরিমাপকে Test Coverage বলে।",
  },
  {
    term: "Traceability Matrix",
    category: "Test Management",
    aliases: ["RTM", "Requirement Traceability Matrix"],
    en: "A Requirement Traceability Matrix maps each requirement to the test cases that verify it, so gaps in coverage are visible.",
    bn: "কোন Requirement কোন Test Case দিয়ে যাচাই হচ্ছে, তা একটি Table-এ মিলিয়ে রাখাকে Requirement Traceability Matrix (RTM) বলে। এতে কোন Requirement Test ছাড়া রয়ে গেছে তা সহজে ধরা পড়ে।",
  },
  {
    term: "Boundary Value Analysis",
    category: "Test Design Techniques",
    aliases: ["BVA"],
    en: "Boundary Value Analysis designs tests at and around the edges of valid input ranges, where defects are most likely.",
    bn: "Input-এর বৈধ সীমার ঠিক কিনারায় (Minimum, Maximum এবং তার আশেপাশে) Test করাকে Boundary Value Analysis বলে, কারণ Bug সাধারণত এই সীমানাতেই বেশি থাকে।",
    exEn: "Age field accepts 18–60: test 17, 18, 60 and 61.",
    exBn: "Age Field-এ ১৮ থেকে ৬০ গ্রহণযোগ্য হলে Test করুন 17, 18, 60 এবং 61 দিয়ে।",
  },
  {
    term: "Equivalence Partitioning",
    category: "Test Design Techniques",
    en: "Equivalence Partitioning divides inputs into groups that the system should treat the same way, then tests one value from each group.",
    bn: "যেসব Input-কে System একইভাবে আচরণ করার কথা, সেগুলোকে আলাদা দলে (Partition) ভাগ করে প্রতিটি দল থেকে একটি মান দিয়ে Test করাকে Equivalence Partitioning বলে।",
  },
  // ── Delivery
  {
    term: "Build",
    category: "DevOps and CI/CD",
    en: "A Build is a compiled, versioned version of the software delivered to an environment for testing or release.",
    bn: "Code Compile করে তৈরি করা নির্দিষ্ট Version-এর Software, যা Testing বা Release-এর জন্য কোনো Environment-এ দেওয়া হয়, তাকে Build বলে।",
  },
  {
    term: "Release",
    category: "DevOps and CI/CD",
    en: "A Release is a version of the software that is made available to users, usually after passing testing and approval.",
    bn: "Testing ও Approval শেষে যে Version-টি User-দের ব্যবহারের জন্য দেওয়া হয়, তাকে Release বলে।",
  },
  {
    term: "Hotfix",
    category: "DevOps and CI/CD",
    en: "A Hotfix is an urgent fix deployed to production outside the normal release schedule to resolve a critical defect.",
    bn: "Production-এ কোনো Critical Bug দেখা দিলে নিয়মিত Release-এর অপেক্ষা না করে জরুরি ভিত্তিতে যে Fix দেওয়া হয়, তাকে Hotfix বলে।",
  },
  {
    term: "CI/CD",
    category: "DevOps and CI/CD",
    aliases: ["Continuous Integration", "Continuous Delivery"],
    en: "CI/CD (Continuous Integration and Continuous Delivery/Deployment) automatically builds, tests and delivers code changes through a pipeline.",
    bn: "Code Change হলেই স্বয়ংক্রিয়ভাবে Build, Test এবং Deploy করার Pipeline-কে CI/CD বলে। এতে Regression Test প্রতিটি Change-এর পর নিজে নিজেই চলে।",
  },
  {
    term: "Production",
    category: "DevOps and CI/CD",
    aliases: ["Prod", "Live Environment"],
    en: "Production is the live environment where real users use the software.",
    bn: "যে Environment-এ আসল User-রা Software ব্যবহার করেন, তাকে Production বা Live Environment বলে।",
  },
  {
    term: "Staging",
    category: "DevOps and CI/CD",
    aliases: ["Staging Environment", "Pre-production"],
    en: "Staging is a pre-production environment that closely mirrors production, used for final testing before release.",
    bn: "Production-এর মতো করে সাজানো একটি Environment, যেখানে Release-এর আগে শেষবারের মতো Testing করা হয়, তাকে Staging বলে।",
  },
  // ── API & web
  {
    term: "API",
    category: "API Testing",
    aliases: ["Application Programming Interface"],
    en: "An API (Application Programming Interface) is a defined contract that lets one software component request data or actions from another.",
    bn: "API হলো এমন একটি নির্দিষ্ট নিয়ম বা Contract, যার মাধ্যমে একটি Software আরেকটি Software-এর কাছ থেকে Data চাইতে বা কোনো কাজ করাতে পারে।",
  },
  {
    term: "HTTP Status Code",
    category: "API Testing",
    aliases: ["Status Code"],
    en: "An HTTP Status Code is a three-digit number in a response that shows the result of a request, such as 200 OK, 404 Not Found or 500 Internal Server Error.",
    bn: "Server-এর Response-এ থাকা তিন অঙ্কের সংখ্যা, যা Request-এর ফলাফল জানায়, তাকে HTTP Status Code বলে। যেমন: `200 OK`, `404 Not Found`, `500 Internal Server Error`।",
  },
  {
    term: "Authentication",
    category: "Security Testing",
    en: "Authentication verifies who a user is, for example by password, OTP or single sign-on.",
    bn: "User আসলেই যে দাবি করছেন সেই ব্যক্তি কি না, তা যাচাই করাকে Authentication বলে, যেমন Password, OTP বা SSO দিয়ে Login।",
  },
  {
    term: "Authorization",
    category: "Security Testing",
    en: "Authorization decides what an authenticated user is allowed to access or do.",
    bn: "Login করা User কোন কোন Page বা Action ব্যবহার করার অনুমতি পাবেন, তা নির্ধারণ করাকে Authorization বলে। যেমন: Student কখনো Admin Panel দেখতে পারবে না।",
  },
];
