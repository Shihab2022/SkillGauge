import {
  ANTI_CHEAT_EVENT_TYPES,
  type BadgeTone,
} from "./constants";

/**
 * Landing-page content & marketing registry.
 *
 * All platform capabilities, feature descriptions, live statistics, navigation
 * links, and FAQ entries are centralized here.
 */

/* -------------------------------------------------------------------- nav */

export interface LandingNavLink {
  href: string;
  label: string;
  badge?: string;
}

/**
 * Public B2C navigation links available WITHOUT login.
 * (Job Openings and Competitions are removed; Exams is shown only after login.)
 */
export const LANDING_PUBLIC_NAV: LandingNavLink[] = [
  { href: "/practice", label: "Practice Arena" },
  { href: "/playground", label: "Compiler" },
  { href: "/resume-builder", label: "Resume Suite" },
];

/**
 * B2C navigation links shown AFTER login (includes Exams).
 */
export const LANDING_AUTH_NAV: LandingNavLink[] = [
  { href: "/practice", label: "Practice Arena" },
  { href: "/playground", label: "Compiler" },
  { href: "/exams", label: "Exams" },
  { href: "/resume-builder", label: "Resume Suite" },
];

/** Keep `LANDING_NAV` exported for compatibility, matching public guest nav. */
export const LANDING_NAV: LandingNavLink[] = LANDING_PUBLIC_NAV;

/**
 * Secondary routes / links shown in header navigation.
 */
export const HEADER_ROUTE_LINKS: LandingNavLink[] = [
  { href: "/register/company", label: "For Teams" },
];

/**
 * Navigation links shown to signed-in B2B users (Recruiter / Company / Admin).
 * Only shown after login; Job Openings and Competitions tabs are omitted.
 */
export const B2B_WORKSPACE_NAV: LandingNavLink[] = [
  { href: "/recruiter/assessments", label: "Assessments" },
  { href: "/recruiter/interviews", label: "AI Interviews" },
  { href: "/recruiter/candidates", label: "Candidates" },
  { href: "/recruiter/reports", label: "Reports" },
];

/**
 * Section links shown to guests exploring the `/b2b` home page (all public, no login required).
 */
export const B2B_GUEST_NAV: LandingNavLink[] = [
  { href: "#features", label: "Capabilities" },
  { href: "#modules", label: "Modules" },
  { href: "#workflow", label: "Hiring Flow" },
  { href: "#proctoring", label: "Proctoring" },
  { href: "#faq", label: "FAQ" },
];

const HOME_PATHS = new Set(["/", "/b2c", "/b2b"]);

/**
 * Resolves a navigation href for the current route.
 */
export function resolveNavHref(
  href: string,
  pathname: string | null,
  fallbackHomePath: string = "/",
): string {
  if (!href.startsWith("#")) return href;
  if (pathname && HOME_PATHS.has(pathname)) return href;
  return `${fallbackHomePath}${href}`;
}

/* ------------------------------------------------------------------ stats */

export interface LandingStat {
  value: string;
  label: string;
  hint: string;
}

/** Verified capability numbers across the SkillGauge platform. */
export const LANDING_STATS: LandingStat[] = [
  {
    value: "1,140+",
    label: "Coding Problems",
    hint: "Algorithms, SQL & full-stack",
  },
  {
    value: "10",
    label: "Browser Runtimes",
    hint: "Python, JS, TS, SQL, Go & more",
  },
  {
    value: "9",
    label: "Tech Exam Banks",
    hint: "1,195 timed certification MCQs",
  },
  {
    value: "20+",
    label: "ATS Resume Templates",
    hint: "Free builder & 0–100 score check",
  },
];

/** B2C-focused stats for the developer & candidate home page. */
export const B2C_STATS: LandingStat[] = [
  {
    value: "1,146+",
    label: "Practice Problems",
    hint: "Easy, Medium & Hard with hidden tests",
  },
  {
    value: "10",
    label: "Browser Runtimes",
    hint: "Pyodide Python, SQLite, JS/TS, Go & React",
  },
  {
    value: "1,195",
    label: "Certification MCQs",
    hint: "9 timed tech exam banks & scorecards",
  },
  {
    value: "20+",
    label: "ATS Resume Templates",
    hint: "Guest Mode builder & 0–100 JD scorer",
  },
];

/** B2B-focused stats for the companies, recruiters & institutes home page. */
export const B2B_STATS: LandingStat[] = [
  {
    value: "3",
    label: "Assessment Formats",
    hint: "Coding, randomized MCQ & written grading",
  },
  {
    value: "12+",
    label: "Proctoring Signals",
    hint: "Webcam vision, tab, blur & multi-IP locks",
  },
  {
    value: "0ms",
    label: "Timer Drift",
    hint: "Server-authoritative database clocks",
  },
  {
    value: "100%",
    label: "Pay Per Candidate",
    hint: "Prepaid credits with zero per-seat lock-in",
  },
];

/* ---------------------------------------------------------- home features */

export interface HomeVisualFeature {
  id: string;
  title: string;
  badge: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  icon: string;
  accentClass: string;
  href: string;
  ctaLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export const HOME_VISUAL_FEATURES: HomeVisualFeature[] = [
  {
    id: "practice",
    title: "Coding Practice Arena",
    badge: "1,140+ Tasks",
    description: "Solve DSA, SQL, and full-stack problems with instant test-case feedback.",
    highlights: ["Easy, Medium & Hard", "Hidden test checks"],
    image: "/images/features/practice-arena.jpg",
    imageAlt: "Laptop showing code editor and passing test cases in Practice Arena",
    icon: "Code2",
    accentClass: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/25",
    href: "/practice",
    ctaLabel: "Start Practicing",
  },
  {
    id: "compiler",
    title: "Online Code Compiler",
    badge: "10 Languages",
    description: "Write and run Python, JS, TypeScript, SQL, Go, Java, and web UI in your browser.",
    highlights: ["Zero local setup", "Live UI & SQL tables"],
    image: "/images/features/online-compiler.jpg",
    imageAlt: "Ultrawide monitor running multi-tab online compiler with terminal and live preview",
    icon: "Terminal",
    accentClass: "bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/25",
    href: "/playground",
    ctaLabel: "Open Compiler",
  },
  {
    id: "resume",
    title: "ATS Resume Builder & Scorer",
    badge: "Free Guest Mode",
    description: "Build clean resumes from 20+ templates and check your 0–100 job match score.",
    highlights: ["Keyword gap check", "Instant PDF export"],
    image: "/images/features/ats-resume.jpg",
    imageAlt: "Laptop showing clean ATS resume layout beside a 94 out of 100 ATS score analyzer",
    icon: "FileText",
    accentClass: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/25",
    href: "/resume-builder",
    ctaLabel: "Build Resume",
    secondaryHref: "/resume-analyzer",
    secondaryLabel: "Score PDF",
  },
  {
    id: "exams",
    title: "Tech Certification Exams",
    badge: "9 Tech Stacks",
    description: "Take timed exams across React, Python, SQL, and DevOps to earn verified scorecards.",
    highlights: ["Auto-graded MCQs", "Shareable scorecards"],
    image: "/images/features/certification-exams.jpg",
    imageAlt: "Developer completing a timed online tech certification exam with achievement badge",
    icon: "Award",
    accentClass: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/25",
    href: "/exams",
    ctaLabel: "Take an Exam",
  },
  {
    id: "interviews",
    title: "AI Video Interviews & Proctoring",
    badge: "For Hiring Teams",
    description: "Screen candidates asynchronously with webcam monitoring and clear AI rubrics.",
    highlights: ["Anti-cheat focus checks", "Automated transcripts"],
    image: "/images/features/ai-interviews.jpg",
    imageAlt: "Software engineer speaking during an AI-monitored remote video interview",
    icon: "Video",
    accentClass: "bg-violet-500/15 text-violet-600 dark:text-violet-400 border-violet-500/25",
    href: "/recruiter/interviews",
    ctaLabel: "Explore Interviews",
  },
  {
    id: "jobs-competitions",
    title: "Tech Jobs & Coding Contests",
    badge: "Jobs + Live Ranks",
    description: "Apply to verified engineering roles or compete in timed coding hackathons.",
    highlights: ["Transparent salary info", "Live leaderboards"],
    image: "/images/features/jobs-competitions.jpg",
    imageAlt: "Modern workspace laptop displaying verified tech job openings and hackathon leaderboard",
    icon: "Trophy",
    accentClass: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/25",
    href: "/jobs",
    ctaLabel: "Browse Jobs",
    secondaryHref: "/competitions",
    secondaryLabel: "Contests",
  },
];

/* ---------------------------------------------------------------- pillars */

export interface LandingFeature {
  id: string;
  eyebrow: string;
  title: string;
  blurb: string;
  icon: string;
  tone: BadgeTone;
  bullets: string[];
  cta: { label: string; href: string };
  featured?: boolean;
}

export const LANDING_FEATURES: LandingFeature[] = [
  {
    id: "ai-interviews",
    eyebrow: "AI Video Interviews · B2B",
    title: "Proctored Asynchronous AI Video Interviews",
    blurb:
      "Screen candidates asynchronously with in-browser webcam & microphone recordings, dynamic question feeds, real-time AI proctoring telemetry, and automated rubric evaluation.",
    icon: "Video",
    tone: "violet",
    featured: true,
    bullets: [
      "Zero-install browser recording room with dynamic per-question timers & progressive hints",
      "Real-time AI proctoring: multiple faces, mobile phones, secondary voices & tab blur",
      "Visual evidence capture: automated timestamped snapshots at every infraction",
      "AI transcript grading with actionable hiring recommendations (STRONG_HIRE to NO_HIRE)",
    ],
    cta: { label: "Explore AI Interviews", href: "/recruiter/interviews" },
  },
  {
    id: "resume-suite",
    eyebrow: "AI Resume Suite · Free Guest Mode",
    title: "Visual Resume Builder & Deterministic ATS Analyzer",
    blurb:
      "Build ATS-parseable resumes from 20+ professional templates, score your resume 0–100 against real job descriptions, and export print-ready A4 PDFs with zero login required.",
    icon: "FileText",
    tone: "blue",
    featured: true,
    bullets: [
      "Deterministic 0–100 scoring across 6 key pillars: ATS layout, experience impact, skills, summary, education & grammar",
      "Job Description keyword match & skill gap analysis identifying missing competencies",
      "20+ ATS-optimized templates across 10 categories with live styling & section reordering",
      "Instant Guest Mode: build, edit and analyze immediately without an account",
    ],
    cta: { label: "Launch Resume Builder", href: "/resume-builder" },
  },
  {
    id: "practice",
    eyebrow: "Practice Arena",
    title: "1,000+ Problem Practice Arena with Test Runner",
    blurb:
      "Work through LeetCode-style challenges across algorithms, data structures, full-stack, and SQL. Code in Monaco and test against visible examples and strict hidden test cases.",
    icon: "Code2",
    tone: "green",
    bullets: [
      "1,000+ curated problems categorized into Easy, Medium, and Hard tiers",
      "Dual test cases: visible examples for debugging plus hidden test suite for strict grading",
      "Monaco editor with multi-language execution, instant output, and memory/runtime metrics",
      "AI Code Coach: instant Big-O time/space profiling, edge-case checks, and refactored code",
      "Filter by technology, tags (Dynamic Programming, Trees, SQL, Hooks), and difficulty",
    ],
    cta: { label: "Solve Problems Free", href: "/practice" },
  },
  {
    id: "playground",
    eyebrow: "Online Compiler",
    title: "10-Language In-Browser Compiler & REPL",
    blurb:
      "A fast, zero-install scratchpad for 10 runtimes: JavaScript, TypeScript, Python (Pyodide WASM), SQLite WASM with live tabular data, Go, Java, HTML, CSS, Tailwind, and React + MUI.",
    icon: "Terminal",
    tone: "indigo",
    bullets: [
      "Client-side Web Worker sandboxes for JavaScript & TypeScript with zero latency",
      "Full CPython execution inside WebAssembly via Pyodide — run real Python in the browser",
      "In-browser SQLite WASM with pre-loaded schemas and live relational result tables",
      "Live sandboxed preview for HTML, CSS, Tailwind CSS, and React + MUI",
    ],
    cta: { label: "Open Online Compiler", href: "/playground" },
  },
  {
    id: "exams",
    eyebrow: "Certification Exams",
    title: "Standardized Technology Certification Exams",
    blurb:
      "Sit timed, auto-graded technology exams across React, Node.js, TypeScript, Python, SQL, and DevOps. Earn shareable digital scorecards that prove hands-on proficiency.",
    icon: "Award",
    tone: "amber",
    bullets: [
      "Exams across modern frontend, backend, databases, and DevOps technologies",
      "Server-authoritative timer prevents browser tampering or client clock modification",
      "Anti-cheat question and option randomization per candidate attempt",
      "Digital scorecards with skill-wise breakdowns and verifiable pass/fail verdicts",
    ],
    cta: { label: "Take a Tech Exam", href: "/exams" },
  },
  {
    id: "assessments",
    eyebrow: "Recruiter Platform",
    title: "Enterprise Assessments & Candidate Pipeline",
    blurb:
      "Companies and universities create custom technical assessments, dispatch single-use email invitations, track candidates through hiring stages, and export detailed CSV reports.",
    icon: "Users",
    tone: "blue",
    bullets: [
      "Author coding problems with custom test cases, MCQs, and subjective written questions",
      "Candidate pipeline management: Invited → Started → Completed → Shortlisted → Hired",
      "Single-use secure email invitation tokens with granular lifecycle status",
      "Collaborative recruiter notes, analytics dashboards, and one-click CSV export",
    ],
    cta: { label: "Create Team Workspace", href: "/register/company" },
  },
  {
    id: "competitions",
    eyebrow: "Competitions",
    title: "Live Coding Competitions & Hackathons",
    blurb:
      "Host time-boxed coding tournaments with real-time synchronized leaderboards, strict timers, and automated tie-breaking based on score and submission speed.",
    icon: "Trophy",
    tone: "red",
    bullets: [
      "Configurable contest parameters: duration, open window, pass mark, and attempt rules",
      "Live synchronized leaderboard ranking participants by points and earliest solve",
      "Automated evaluation pipeline for instantaneous verdict generation",
      "Ideal for university hackathons, corporate coding challenges, and public cups",
    ],
    cta: { label: "Browse Competitions", href: "/competitions" },
  },
  {
    id: "proctoring",
    eyebrow: "Anti-Cheating Telemetry",
    title: "Multi-Sensor Proctoring & Audit Trail",
    blurb:
      "Every exam attempt and interview is monitored by multi-layered integrity telemetry, giving review panels a timestamped infraction timeline and calculated risk score.",
    icon: "ShieldCheck",
    tone: "red",
    bullets: [
      `${ANTI_CHEAT_EVENT_TYPES.length} telemetry signals: tab switches, window blur, fullscreen exits & clipboard copy/paste`,
      "Multi-session and concurrent IP detection to eliminate proxy test taking",
      "Immutable audit logs, soft-deletion recovery, and role-based access control",
      "Server-authoritative timers that auto-submit attempts immediately upon expiration",
    ],
    cta: { label: "See Security Details", href: "/register/company" },
  },
];

export const LANDING_PILLARS = LANDING_FEATURES;

export const LANDING_PILLARS_BY_ID: Record<string, LandingFeature> = Object.fromEntries(
  LANDING_FEATURES.map((pillar) => [pillar.id, pillar]),
);

/** Look up a pillar's copy (falls back to the first feature). */
export function pillarById(id: string): LandingFeature {
  return LANDING_PILLARS_BY_ID[id] ?? LANDING_FEATURES[0]!;
}

/* ----------------------------------------------------------------- tracks */

export interface LandingTrackGroup {
  category: string;
  description: string;
  items: string[];
}

/** Technologies a candidate can be examined or tested on today. */
export const LANDING_TRACKS: LandingTrackGroup[] = [
  {
    category: "Frontend & UI",
    description: "Semantics, responsive styling, modern frameworks and UI component design.",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    category: "Backend & Systems",
    description: "API design, concurrency, relational data modelling and server runtimes.",
    items: ["Node.js", "Express", "Python", "SQL", "PostgreSQL", "Go", "Java", "Prisma"],
  },
  {
    category: "DevOps & Cloud",
    description: "Containerization, deployment lifecycles, automation and infrastructure.",
    items: ["Docker", "Linux CLI", "Git & CI/CD", "Redis", "Cloud Deployment"],
  },
  {
    category: "Computer Science",
    description: "Core problem-solving fundamentals that transcend language boundaries.",
    items: ["Data Structures", "Algorithms", "Time Complexity", "System Design", "Clean Code"],
  },
];

/* ------------------------------------------------------------- playground */

export interface PlaygroundDemo {
  language: string;
  label: string;
  file: string;
  code: string[];
  output: string[];
  elapsed: string;
}

/** Preview snippets for the marketing code panel. */
export const PLAYGROUND_DEMOS: PlaygroundDemo[] = [
  {
    language: "javascript",
    label: "JavaScript",
    file: "twoSum.js",
    code: [
      "// Two Sum - Find indices of numbers adding to target",
      "function twoSum(nums, target) {",
      "  const map = new Map();",
      "  for (let i = 0; i < nums.length; i++) {",
      "    const diff = target - nums[i];",
      "    if (map.has(diff)) return [map.get(diff), i];",
      "    map.set(nums[i], i);",
      "  }",
      "  return [];",
      "}",
      "",
      "console.log('Result:', twoSum([2, 7, 11, 15], 9));",
    ],
    output: ["> Result: [0, 1]", "exit 0 · 38 ms · 0 errors"],
    elapsed: "38 ms",
  },
  {
    language: "typescript",
    label: "TypeScript",
    file: "analytics.ts",
    code: [
      "interface Candidate { id: string; score: number; passed: boolean }",
      "",
      "function calculatePassingRate(candidates: Candidate[]): string {",
      "  const passed = candidates.filter(c => c.passed).length;",
      "  const rate = (passed / candidates.length) * 100;",
      "  return `${rate.toFixed(1)}%`;",
      "}",
      "",
      "const data = [{ id: 'c1', score: 92, passed: true }, { id: 'c2', score: 84, passed: true }];",
      "console.log('Pass rate:', calculatePassingRate(data));",
    ],
    output: ["> Pass rate: 100.0%", "typecheck passed · exit 0"],
    elapsed: "1.1 s",
  },
  {
    language: "python",
    label: "Python",
    file: "solution.py",
    code: [
      "# Pyodide In-Browser Python REPL",
      "def max_subarray(nums: list[int]) -> int:",
      "    cur_sum = max_sum = nums[0]",
      "    for num in nums[1:]:",
      "        cur_sum = max(num, cur_sum + num)",
      "        max_sum = max(max_sum, cur_sum)",
      "    return max_sum",
      "",
      "print('Max contiguous sum:', max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]))",
    ],
    output: ["> Max contiguous sum: 6", "Pyodide WASM runtime · exit 0 · 62 ms"],
    elapsed: "62 ms",
  },
  {
    language: "sql",
    label: "SQL",
    file: "queries.sql",
    code: [
      "-- In-Browser SQLite WASM Query",
      "SELECT",
      "  c.name AS company,",
      "  COUNT(a.id) AS total_assessments,",
      "  AVG(att.score) AS average_score",
      "FROM companies c",
      "JOIN assessments a ON a.company_id = c.id",
      "JOIN attempts att ON att.assessment_id = a.id",
      "WHERE att.status = 'COMPLETED'",
      "GROUP BY c.id",
      "ORDER BY average_score DESC;",
    ],
    output: [
      "company         | total_assessments | average_score",
      "Acme Cloud Corp | 48                | 88.6",
      "Nexus Systems   | 32                | 84.1",
      "2 rows returned · 14 ms",
    ],
    elapsed: "14 ms",
  },
];

/* ---------------------------------------------------------- how it works */

export interface LandingStep {
  step: string;
  title: string;
  description: string;
  icon: string;
}

export const LANDING_STEPS: LandingStep[] = [
  {
    step: "01",
    title: "Pick Your Path",
    description:
      "Join as a developer to practice 1,000+ problems, build an ATS resume, and certify skills — or create a company workspace to hire at scale.",
    icon: "UserPlus",
  },
  {
    step: "02",
    title: "Assess or Practice",
    description:
      "Take timed technology exams, test solutions in the 10-language sandbox, or set up proctored AI video interviews with automated rubrics.",
    icon: "FilePlus2",
  },
  {
    step: "03",
    title: "Real-Time Proctoring",
    description:
      "Server-authoritative timers, tab focus detection, copy-paste guards, and AI facial/audio monitoring ensure uncompromised integrity.",
    icon: "Timer",
  },
  {
    step: "04",
    title: "Instant AI & Automated Scoring",
    description:
      "Get deterministic 0–100 ATS feedback, instant code verdicts across hidden tests, and AI interview hiring recommendations.",
    icon: "BarChart3",
  },
];

/* ------------------------------------------------------------- audiences */

export interface LandingAudience {
  id: string;
  label: string;
  kind: "B2B" | "B2C";
  headline: string;
  description: string;
  bullets: string[];
  cta: { label: string; href: string };
}

export const LANDING_AUDIENCES: LandingAudience[] = [
  {
    id: "candidates",
    label: "Developers & Candidates",
    kind: "B2C",
    headline: "Prove real engineering skills, not just resume keywords",
    description:
      "Practice 1,140+ coding challenges, run code in 10 browser languages, build a 0–100 scored ATS resume, and earn verified tech certifications—free.",
    bullets: [
      "1,140+ algorithm, data structure & SQL problems",
      "10-language browser compiler with zero setup",
      "ATS Resume Builder & instant job keyword check",
      "Verified tech exams & direct job applications",
    ],
    cta: { label: "Start Practicing Free", href: "/practice" },
  },
  {
    id: "companies",
    label: "Companies & Recruiters",
    kind: "B2B",
    headline: "Hire verified technical talent faster with AI proctoring",
    description:
      "Screen candidates with custom coding tests, asynchronous AI video interviews, anti-cheat proctoring, and a streamlined hiring pipeline.",
    bullets: [
      "Proctored AI video interviews with clear rubrics",
      "Tamper-proof timers, tab & webcam monitoring",
      "Full candidate pipeline from invite to hire",
      "Pay per candidate evaluated—no per-seat lock-in",
    ],
    cta: { label: "Create Company Workspace", href: "/register/company" },
  },
  {
    id: "institutes",
    label: "Universities & Bootcamps",
    kind: "B2B",
    headline: "Run classroom exams and hackathons on one engine",
    description:
      "Administer coding lab exams, semester tests, and student hackathons with secure single-use links and live synchronized leaderboards.",
    bullets: [
      "Invite student cohorts with one-time exam links",
      "Live leaderboards for hackathons & contests",
      "Automatic hidden-test grading & cheat detection",
      "One-click CSV grade sheets for faculty review",
    ],
    cta: { label: "Set Up Cohort Assessments", href: "/register/company" },
  },
];

/* --------------------------------------------------- extra capabilities */

export interface LandingCapability {
  title: string;
  description: string;
  icon: string;
}

export const LANDING_CAPABILITIES: LandingCapability[] = [
  {
    title: "AI Video Interviews",
    description:
      "Asynchronous video screening with automated AI transcription, question rubrics, and hiring recommendations.",
    icon: "Video",
  },
  {
    title: "ATS Resume Analyzer",
    description:
      "Deterministic 0–100 scoring, job description keyword gap match, and 20+ ATS-optimized templates.",
    icon: "FileText",
  },
  {
    title: "10-Language Browser Compiler",
    description:
      "Monaco editor with Pyodide Python WASM, SQLite WASM tables, Web Worker JS/TS, and live HTML/CSS previews.",
    icon: "Terminal",
  },
  {
    title: "Anti-Cheating Telemetry",
    description:
      "Server-authoritative clock, tab switch tracking, window blur detection, and multi-session locks.",
    icon: "ShieldCheck",
  },
  {
    title: "Recruitment Pipeline & Notes",
    description:
      "Track candidates through hiring stages, share internal recruiter notes, and export CSV reports.",
    icon: "Users",
  },
  {
    title: "Digital Certifications & Scorecards",
    description:
      "Verifiable scorecards showing percentage, points, percentile rank, and question-by-question breakdown.",
    icon: "Award",
  },
];

/* -------------------------------------------------------------------- faq */

export interface LandingFaq {
  question: string;
  answer: string;
}

export const LANDING_FAQ: LandingFaq[] = [
  {
    question: "Is SkillGauge free for individual developers?",
    answer:
      "Yes. Practicing 1,140+ coding problems, using the 10-language browser compiler, taking tech exams, applying to jobs, and building ATS resumes are all free for individual learners.",
  },
  {
    question: "Do I need an account to try the Resume Builder or Compiler?",
    answer:
      "No. You can build and score an ATS resume in Guest Mode and run code in the online compiler right away without signing up.",
  },
  {
    question: "How do proctored exams and AI video interviews work?",
    answer:
      "Candidates take timed tests or record video answers directly in their browser—no downloads needed. Built-in tab, timer, and webcam checks keep every assessment fair and reliable.",
  },
  {
    question: "Which programming languages are supported?",
    answer:
      "You can run JavaScript, TypeScript, Python, SQL, Go, Java, HTML, CSS, Tailwind, and React right inside your browser.",
  },
  {
    question: "How does pricing work for companies and teams?",
    answer:
      "Companies pay only per candidate evaluated using transparent credit packages—no expensive per-seat subscriptions.",
  },
];

export const B2C_FAQ: LandingFaq[] = [
  {
    question: "Is SkillGauge completely free for developers and job seekers?",
    answer:
      "Yes. Solving 1,146+ coding challenges, running code in the 10-language browser compiler, building and scoring ATS resumes, taking tech certification exams, and applying to jobs are free for individual developers.",
  },
  {
    question: "Can I use the ATS Resume Builder and Online Compiler without signing up?",
    answer:
      "Yes. Both the 20+ template ATS Resume Builder & 0–100 Scorer and the 10-language Browser Compiler work immediately in Guest Mode with zero login required.",
  },
  {
    question: "How does the 0–100 ATS Resume Analyzer score my CV?",
    answer:
      "It runs a deterministic 6-pillar check across ATS parseability, quantified work impact, job-description keyword match, skills alignment, summary clarity, and formatting—showing exact missing keywords before you apply.",
  },
  {
    question: "Which runtimes are available in the Practice Arena and Compiler?",
    answer:
      "You can write and execute JavaScript, TypeScript, Python (Pyodide WASM), SQL (SQLite WASM with live tables), Go, Java, HTML, CSS, Tailwind CSS, and React + MUI right in your browser.",
  },
  {
    question: "What do I get after passing a Technology Certification Exam?",
    answer:
      "Every completed exam generates a verifiable digital scorecard with your percentage score, points, topic-level breakdown, and pass/fail status that you can review anytime in your candidate dashboard.",
  },
];

export const B2B_FAQ: LandingFaq[] = [
  {
    question: "How does pricing work for companies, recruiters, and universities?",
    answer:
      "SkillGauge uses a prepaid credit wallet with transparent pay-per-candidate evaluation. There are no expensive per-seat licenses—invite your whole recruiting team using your company join code.",
  },
  {
    question: "How do proctored asynchronous AI video interviews work?",
    answer:
      "Candidates receive a single-use browser link (/interview/[token]) with no app downloads. The room records webcam and audio answers per question while computer vision monitors multiple faces, mobile devices, extra voices, and tab switches, then produces an AI rubric verdict (STRONG_HIRE to NO_HIRE).",
  },
  {
    question: "Can we combine custom coding, MCQ, and written questions in one assessment?",
    answer:
      "Yes. Authors can mix custom coding problems (with visible and hidden test cases), randomized MCQs, and subjective written prompts, then grade written answers in the hybrid evaluation queue.",
  },
  {
    question: "How do you prevent cheating and clock tampering during exams?",
    answer:
      "All attempt timers are server-authoritative (0ms drift) and auto-submit on expiry. We also track tab switches, window blurs, fullscreen exits, copy/paste events, concurrent IP/session locks, and optional live webcam/audio proctoring.",
  },
  {
    question: "Does SkillGauge include an ATS job board and team collaboration?",
    answer:
      "Yes. Publish jobs with custom screening fields on the public job board and your branded /careers/[slug] portal, invite applicants to assessments in one click, collaborate with shared or private notes, and export CSV reports.",
  },
];

/* ---------------------------------------------------------------- footer */

export interface LandingFooterGroup {
  title: string;
  links: { label: string; href: string }[];
}

export const LANDING_FOOTER_GROUPS: LandingFooterGroup[] = [
  {
    title: "For Developers (B2C)",
    links: [
      { label: "B2C Home", href: "/b2c" },
      { label: "Practice Arena", href: "/practice" },
      { label: "Online Compiler", href: "/playground" },
      { label: "Resume Builder", href: "/resume-builder" },
      { label: "Resume Scorer", href: "/resume-analyzer" },
      { label: "Certification Exams", href: "/exams" },
      { label: "Tech Jobs", href: "/jobs" },
      { label: "Competitions", href: "/competitions" },
    ],
  },
  {
    title: "For Hiring Teams (B2B)",
    links: [
      { label: "B2B Home", href: "/b2b" },
      { label: "Create Company Workspace", href: "/register/company" },
      { label: "Post a Job", href: "/recruiter/jobs/new" },
      { label: "AI Video Interviews", href: "/recruiter/interviews" },
      { label: "Recruiter Join with Code", href: "/register/recruiter" },
    ],
  },
  {
    title: "Account & Help",
    links: [
      { label: "Sign In", href: "/login" },
      { label: "Developer Sign Up", href: "/register/candidate" },
      { label: "Features", href: "#features" },
      { label: "How It Works", href: "#workflow" },
      { label: "FAQ", href: "#faq" },
    ],
  },
];

export const B2C_FOOTER_GROUPS: LandingFooterGroup[] = [
  {
    title: "Practice & Tools",
    links: [
      { label: "B2C Home", href: "/b2c" },
      { label: "Practice Arena", href: "/practice" },
      { label: "Online Compiler", href: "/playground" },
      { label: "Certification Exams", href: "/exams" },
      { label: "Competitions", href: "/competitions" },
    ],
  },
  {
    title: "Career & Jobs",
    links: [
      { label: "ATS Resume Builder", href: "/resume-builder" },
      { label: "ATS Resume Scorer", href: "/resume-analyzer" },
      { label: "Job Openings", href: "/jobs" },
      { label: "My Dashboard", href: "/candidate/dashboard" },
    ],
  },
  {
    title: "Account & Guide",
    links: [
      { label: "Developer Sign Up", href: "/register/candidate" },
      { label: "Sign In", href: "/login" },
      { label: "B2C Features", href: "#features" },
      { label: "Workflow", href: "#workflow" },
      { label: "FAQ", href: "#faq" },
    ],
  },
];

export const B2B_FOOTER_GROUPS: LandingFooterGroup[] = [
  {
    title: "Hiring Suite",
    links: [
      { label: "B2B Home", href: "/b2b" },
      { label: "Assessments", href: "/recruiter/assessments" },
      { label: "AI Video Interviews", href: "/recruiter/interviews" },
      { label: "Candidate Pipeline", href: "/recruiter/candidates" },
      { label: "Reports & Analytics", href: "/recruiter/reports" },
    ],
  },
  {
    title: "Jobs & Contests",
    links: [
      { label: "Job Openings", href: "/recruiter/jobs" },
      { label: "Post a Job", href: "/recruiter/jobs/new" },
      { label: "Competitions", href: "/recruiter/competitions" },
      { label: "Credits & Billing", href: "/recruiter/credits" },
    ],
  },
  {
    title: "Workspace & Guide",
    links: [
      { label: "Create Company Workspace", href: "/register/company" },
      { label: "Recruiter Join with Code", href: "/register/recruiter" },
      { label: "Capabilities", href: "#features" },
      { label: "Proctoring", href: "#proctoring" },
      { label: "FAQ", href: "#faq" },
    ],
  },
];

/* ------------------------------------------- complete implemented modules */

export type FeatureModuleCategory = "b2c" | "b2b" | "platform";

export interface ImplementedFeatureModule {
  id: string;
  number: string;
  category: FeatureModuleCategory;
  categoryLabel: string;
  title: string;
  summary: string;
  highlights: string[];
  techTag: string;
  routeHint: string;
  href: string;
  ctaLabel: string;
  icon: string;
  tone: BadgeTone;
}

/**
 * Exhaustive inventory of every production module implemented across SkillGauge
 * (frontend Next.js App Router + backend Express 5 / Prisma 7 REST API).
 */
export const IMPLEMENTED_FEATURE_MODULES: ImplementedFeatureModule[] = [
  {
    id: "practice-arena",
    number: "01",
    category: "b2c",
    categoryLabel: "B2C · Developers",
    title: "Practice Arena (1,146+ Problems)",
    summary:
      "LeetCode-caliber coding drills combining 110 hand-authored challenges and 1,036 generated algorithmic sets with Monaco Editor.",
    highlights: [
      "Easy, Medium & Hard tiers with topic tags & search",
      "Visible example cases + hidden validation test suites",
      "In-browser JS, TS & Pyodide Python execution",
      "AI Code Coach for Big-O profiling & one-click refactoring",
      "Progressive hints & topic playbooks",
    ],
    techTag: "Monaco + Pyodide",
    routeHint: "/practice",
    href: "/practice",
    ctaLabel: "Open Practice Arena",
    icon: "Code2",
    tone: "green",
  },
  {
    id: "online-compiler",
    number: "02",
    category: "b2c",
    categoryLabel: "B2C · Developers",
    title: "10-Language Browser Compiler & REPL",
    summary:
      "Zero-install developer scratchpad running scripting, systems, database, and live web UI runtimes directly in the browser or remote sandbox.",
    highlights: [
      "Dedicated Web Worker sandbox for JavaScript & TypeScript",
      "Full CPython via Pyodide WASM & SQLite WASM tables",
      "Live iframe preview for HTML, CSS, Tailwind & React + MUI",
      "Remote sandbox proxy for Go & Java with STDIN support",
    ],
    techTag: "WASM + Web Workers",
    routeHint: "/playground",
    href: "/playground",
    ctaLabel: "Launch Compiler",
    icon: "Terminal",
    tone: "indigo",
  },
  {
    id: "tech-exams",
    number: "03",
    category: "b2c",
    categoryLabel: "B2C · Certification",
    title: "9 Standardized Technology Exam Banks",
    summary:
      "Timed, auto-graded certification papers drawn from 1,195 curated MCQs across frontend, backend, database, and DevOps stacks.",
    highlights: [
      "Banks for JS, TS, Python, React, Next.js, HTML, CSS, SQL & DevOps",
      "Per-attempt question & option randomization",
      "Enforced countdown clock with automatic grading",
      "Verifiable digital scorecards & topic breakdowns",
    ],
    techTag: "1,195 Bank MCQs",
    routeHint: "/exams",
    href: "/exams",
    ctaLabel: "Take an Exam",
    icon: "Award",
    tone: "amber",
  },
  {
    id: "resume-ats-suite",
    number: "04",
    category: "b2c",
    categoryLabel: "B2C · Guest Mode",
    title: "Visual Resume Builder & 0–100 ATS Analyzer",
    summary:
      "Author ATS-parseable resumes with 20 templates, immutable version snapshots, public sharing links, and deterministic JD keyword matching.",
    highlights: [
      "20 templates across 10 categories with print-ready A4 PDF",
      "Deterministic 6-pillar 0–100 ATS score & JD gap analysis",
      "Immutable resume versions, URL/file JD intake & AI assist",
      "Public share links (/resumes/shared/:slug) & zero-login Guest Mode",
    ],
    techTag: "6-Pillar Rubric",
    routeHint: "/resume-builder",
    href: "/resume-builder",
    ctaLabel: "Build ATS Resume",
    icon: "FileText",
    tone: "blue",
  },
  {
    id: "competitions",
    number: "05",
    category: "b2c",
    categoryLabel: "B2C & Campus",
    title: "Coding Competitions & Live Leaderboards",
    summary:
      "Time-boxed contests and hackathons with synchronized papers, custom recruiter question banks, and automated tie-broken rankings.",
    highlights: [
      "Configurable duration, open windows, pass marks & rules",
      "Build papers from shared banks or custom company problems",
      "Real-time leaderboard ranked by points & earliest solve",
      "Dedicated result scorecards per competition entry",
    ],
    techTag: "Live Rankings",
    routeHint: "/competitions",
    href: "/competitions",
    ctaLabel: "Browse Competitions",
    icon: "Trophy",
    tone: "red",
  },
  {
    id: "ashby-jobs",
    number: "06",
    category: "b2c",
    categoryLabel: "B2C & B2B · ATS",
    title: "Ashby-Style Job Board & Branded Career Pages",
    summary:
      "Public tech job board and per-company career portals featuring formatted descriptions, custom screening fields, and full ATS pipelines.",
    highlights: [
      "Global board (/jobs) + company career pages (/careers/[slug])",
      "Markdown headings/bullets + custom select, boolean & URL fields",
      "Candidate application tracker (/candidate/applications)",
      "One-click invite from applicant to assessment or AI interview",
    ],
    techTag: "Ashby-Grade ATS",
    routeHint: "/jobs",
    href: "/jobs",
    ctaLabel: "Explore Job Board",
    icon: "Briefcase",
    tone: "violet",
  },
  {
    id: "assessment-engine",
    number: "07",
    category: "b2b",
    categoryLabel: "B2B · Assessments",
    title: "Multi-Format Assessments & Evaluation Queue",
    summary:
      "Author Coding, MCQ, and Written assessments with dual-layer test cases, governed lifecycles, templates, and hybrid manual grading.",
    highlights: [
      "Coding, MCQ & subjective Written problem authoring",
      "Lifecycle state machine: Draft → Published → Active → Closed → Archived",
      "4 access policies: Public, Private, Invitation-Only & Access Code",
      "Auto-grading + recruiter Written review queue with score recalculation",
    ],
    techTag: "Hybrid Grading",
    routeHint: "/recruiter/assessments",
    href: "/recruiter/assessments",
    ctaLabel: "Explore Assessments",
    icon: "ClipboardList",
    tone: "indigo",
  },
  {
    id: "ai-video-interviews",
    number: "08",
    category: "b2b",
    categoryLabel: "B2B · AI Screening",
    title: "Proctored Asynchronous AI Video Interviews",
    summary:
      "Browser-based webcam and microphone interview rooms with dynamic question banks, computer vision violation detection, and AI rubric scoring.",
    highlights: [
      "Zero-install room (/interview/[token]) with per-question timers & hints",
      "Detects multiple faces, missing face, phones, extra voices & tab blur",
      "Captures timestamped JPEG evidence snapshots + critical termination",
      "AI transcript grading with STRONG_HIRE to NO_HIRE verdicts",
    ],
    techTag: "Vision + Rubric AI",
    routeHint: "/recruiter/interviews",
    href: "/recruiter/interviews",
    ctaLabel: "Explore AI Interviews",
    icon: "Video",
    tone: "violet",
  },
  {
    id: "recruiter-pipeline",
    number: "09",
    category: "b2b",
    categoryLabel: "B2B · Hiring Ops",
    title: "Candidate Pipeline, Invites, Notes & CSV Reports",
    summary:
      "Manage end-to-end hiring from single-use email invitations to collaborative recruiter notes, skill scorecards, and Redis-cached analytics.",
    highlights: [
      "Single-use token exam invitations & automatic result emails",
      "Pipeline stages: Invited → Started → Completed → Shortlisted → Hired",
      "Shared or private recruiter notes & in-app Notification Bell",
      "Percentile ranks, skill breakdowns & one-click CSV report export",
    ],
    techTag: "Analytics + CSV",
    routeHint: "/recruiter/candidates",
    href: "/recruiter/candidates",
    ctaLabel: "View Recruiter Suite",
    icon: "BarChart3",
    tone: "blue",
  },
  {
    id: "anti-cheat-telemetry",
    number: "10",
    category: "platform",
    categoryLabel: "Security · Integrity",
    title: "Server Clock, Live Webcam HUD & Anti-Cheat",
    summary:
      "Multi-layered integrity engine pairing tamper-proof database timers and browser telemetry with an optional live webcam/mic Proctor HUD.",
    highlights: [
      "Server-authoritative clock with 0ms drift & auto-submit on expiry",
      "Tab switch, window blur, fullscreen exit & copy-paste telemetry",
      "Concurrent multi-session / IP lock (AttemptSession)",
      "Live webcam & audio Proctor HUD on timed assessments",
    ],
    techTag: "5-Layer Proctoring",
    routeHint: "/#proctoring",
    href: "#proctoring",
    ctaLabel: "See Telemetry Console",
    icon: "ShieldCheck",
    tone: "red",
  },
  {
    id: "auth-teams-billing",
    number: "11",
    category: "platform",
    categoryLabel: "Platform · Billing",
    title: "RBAC Auth, Join Codes & SSLCommerz Wallet",
    summary:
      "Enterprise identity and pay-per-candidate billing with 4 RBAC roles, company join codes, team seats, and idempotent payment webhooks.",
    highlights: [
      "4 RBAC roles (Candidate, Recruiter, Company, Admin) + dual-JWT rotation",
      "Friendly company join codes (e.g. TECHCOR-4F2A19) & seat roles",
      "Prepaid credit wallet & full CreditTransaction audit ledger",
      "SSLCommerz checkout integration with idempotent IPN webhook",
    ],
    techTag: "RBAC + SSLCommerz",
    routeHint: "/register/company",
    href: "/register/company",
    ctaLabel: "Create Company Workspace",
    icon: "CreditCard",
    tone: "green",
  },
  {
    id: "admin-governance",
    number: "12",
    category: "platform",
    categoryLabel: "Admin · Governance",
    title: "Admin Control Center, Moderation & Audit Logs",
    summary:
      "Central system oversight for platform revenue, user moderation, AI proctoring switches, IP security signals, and immutable audit trails.",
    highlights: [
      "Platform-wide stats for revenue, users, companies & assessments",
      "User suspension, activation, soft deletion & role reassignment",
      "Admin AI proctoring toggles per assessment + problem oversight",
      "IP security monitor & immutable AuditLog with actor/diff metadata",
    ],
    techTag: "Audit Governance",
    routeHint: "/admin/dashboard",
    href: "/admin/dashboard",
    ctaLabel: "Open Admin Portal",
    icon: "Lock",
    tone: "slate",
  },
];
