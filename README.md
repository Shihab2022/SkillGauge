# SkillGauge — AI-Powered Developer Assessment, Learning & Hiring Platform

[![Next.js](https://img.shields.io/badge/Frontend-Next.js%2014-black?logo=next.js)](https://nextjs.org)
[![Express](https://img.shields.io/badge/Backend-Express%205-lightgrey?logo=express)](https://expressjs.com)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript%205-blue?logo=typescript)](https://www.typescriptlang.org)
[![Prisma](https://img.shields.io/badge/ORM-Prisma%207-darkblue?logo=prisma)](https://www.prisma.io)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-336791?logo=postgresql)](https://www.postgresql.org)
[![Redis](https://img.shields.io/badge/Cache-Redis-DC382D?logo=redis)](https://redis.io)
[![AI](https://img.shields.io/badge/AI-Gemini%20%7C%20OpenAI%20%2B%20Offline%20Fallback-8A2BE2)](AI_FEATURES.md)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC?logo=tailwind-css)](https://tailwindcss.com)
[![Monaco Editor](https://img.shields.io/badge/IDE-Monaco%20Editor-blue)](https://microsoft.github.io/monaco-editor/)

**SkillGauge** is an AI-first, full-stack **B2B** and **B2C** developer assessment, coding practice, and hiring platform built around a unified multi-provider LLM gateway (**Google Gemini** & **OpenAI-compatible** models) with deterministic offline fallbacks:

- **AI-First Across Every Workflow:** Ships **14 implemented AI systems** spanning a Socratic no-spoiler coding tutor, error & stack-trace debugger, 10-language code translator, SQLite WASM query assistant, dry-run test-failure diagnoser, personalized 7-day study roadmap generator, Big-O code coach, proctored AI video interview grading & hiring panel recommendations, real-time exam proctoring HUD, 6-pillar ATS resume analyzer, 16-action AI resume writing studio, multimodal vision OCR, and job-to-resume keyword tailoring.
- **B2B (Enterprise, Teams & Recruiters):** Publish **Ashby-style job boards & company career pages**, run **coding, MCQ, and written** assessments with **server-authoritative timers** and **Exam Hall Guard** tab/fullscreen locking, conduct **proctored AI video interviews**, diagnose hidden submission failures, evaluate code in isolated sandboxes, and manage full applicant pipelines and analytics.
- **B2C (Candidates & Developers):** Practice on a curated **1,000+ problem question bank**, run code in a **10-language in-browser playground** (Web Worker, Pyodide WASM, SQLite WASM, live iframe, remote Go/Java proxy), get coached by AI tutors and Big-O profilers, generate adaptive **7-day study roadmaps**, sit for **standardized technology MCQ exams**, compete in **coding contests**, and craft ATS-optimized resumes without even needing an account.

---

## Documentation Directory

| Resource | Description | Path / URL |
| :--- | :--- | :--- |
| **Complete AI Features Catalog** | Deep inventory of implemented AI systems + 40 planned AI expansions | [`AI_FEATURES.md`](AI_FEATURES.md) |
| **Feature Expansion Roadmap** | 25+ planned platform features across 5 strategic tiers | [`ROADMAP.md`](ROADMAP.md) |
| **Authentication & Email Flow** | Roles, join codes, verification tokens, and invitation lifecycles | [`docs/AUTH_AND_EMAIL.md`](docs/AUTH_AND_EMAIL.md) |
| **Backend Technical Guide** | Architecture, environment configuration, database setup, and deployment | [`server/README.md`](server/README.md) |
| **Complete REST API Reference** | Technical schema, database models, enums, error contracts | [`server/api.md`](server/api.md) |
| **Interactive OpenAPI / Swagger** | Interactive browser API explorer | `http://localhost:5000/api/docs` |
| **Postman Collection** | Pre-built API collection for manual testing | [`server/docs/postman-collection.json`](server/docs/postman-collection.json) |

---

## AI Features & Architecture (Deep Dive)

AI is not bolted onto SkillGauge as a single chatbot widget — it is integrated directly into **learning, debugging, code review, interviewing, proctoring, hiring evaluation, and career readiness** through a shared architectural foundation.

### Core AI Design Philosophy: LLM-First with Deterministic Offline Fallback

Every server-side AI feature flows through a unified gateway ([`server/src/lib/llm.ts`](server/src/lib/llm.ts)) built around four engineering principles:

1. **Multi-Provider Flexibility (`auto` | `gemini` | `openai`):**
   - Native **Google Gemini REST API** integration (default `gemini-2.5-flash`) with auto-detection when `GEMINI_API_KEY` or an `AIza...` key is configured.
   - **OpenAI-compatible** `/chat/completions` support (default `gpt-4o-mini`, configurable `AI_BASE_URL` for Azure, Groq, OpenRouter, Ollama, vLLM, etc.).
2. **Always-On Graceful Degradation:**
   - If `AI_ENABLED="false"`, no API key is configured, a timeout occurs, or an upstream quota fails, `callLlmText` / `callLlmJson` returns `null` rather than crashing.
   - Every AI module automatically falls back to a **purpose-built deterministic offline engine** (heuristic tutor, error classifier, static SQL analyzer, loop-depth Big-O profiler, interview rubric scorer, or 6-pillar ATS scorer) and tags every response with its active `provider` (`"gemini"`, `"openai"`, `"heuristic"`, `"rubric"`, or `"deterministic"`).
3. **Structured Output & Prompt-Injection Hardening:**
   - Strict JSON mode (`responseMimeType: "application/json"` on Gemini, `response_format: { type: "json_object" }` on OpenAI-compatible APIs) with markdown fence stripping and recovery parsing (`parseJsonFromModelText`).
   - All user-supplied code, problem descriptions, transcripts, SQL schemas, and resume text are serialized and explicitly treated as **untrusted data**, reducing prompt-injection exposure.
   - Multi-turn conversation history is normalized so Gemini receives valid alternating `user` / `model` turns starting with a user message.
4. **Multimodal Vision & Dedicated Rate Limiting:**
   - Built-in vision payload support (`imageBase64` + `imageMime`) powering image resume OCR today and future snapshot proctoring.
   - Separate rate limiters (`aiCoachRateLimiter`, `aiLearningRateLimiter`, `aiLimiter`) protect inference endpoints while keeping Practice, Playground, and Resume guest experiences accessible via `optionalAuth` / guest identity.

```mermaid
flowchart TD
    Config["AI Config (server/src/config/index.ts)<br/>AI_PROVIDER | GEMINI_API_KEY | AI_API_KEY"] --> Gateway["Unified LLM Gateway (server/src/lib/llm.ts)<br/>Text | Strict JSON Mode | Multi-Turn History | Vision"]
    Gateway --> Gemini["Google Gemini API<br/>(default: gemini-2.5-flash)"]
    Gateway --> OpenAI["OpenAI-Compatible API<br/>(default: gpt-4o-mini)"]
    Gateway -.->|null on disabled / timeout / error| Fallback["Deterministic Offline Engines<br/>(Heuristics, Static Analysis, Rubrics)"]

    Gateway --> Learning["AI Learning Suite (/api/v1/ai-learning)<br/>Tutor | Debugger | Translator | SQL | Diagnoser | Roadmap"]
    Gateway --> Coach["AI Code Coach (/api/v1/code-coach)<br/>Big-O Complexity & Refactoring"]
    Gateway --> Interview["AI Video Interviews (aiInterview.ts)<br/>Transcript Grading & Hiring Panel"]
    Gateway --> Resume["AI Resume Suite (/api/v1/resumes)<br/>ATS Scorer | 16 Writing Actions | Vision OCR"]

    BrowserAI["Browser-Side AI & Telemetry<br/>FaceDetector | Web Audio RMS | SpeechRecognition | TTS"] --> Proctor["Proctoring & Interview Engines<br/>(Interviews + AttemptProctorHud)"]
```

### At-a-Glance Summary of Implemented AI Systems (14 Capabilities)

| # | AI System | Primary Audience | API Endpoint / Module | Offline Fallback |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Socratic AI Hint Tutor (No Spoilers)** | B2C Developers | `POST /api/v1/ai-learning/tutor` | Level-aware heuristic tutor |
| 2 | **AI Error & Stack-Trace Debugger** | B2C Developers | `POST /api/v1/ai-learning/debug` | Regex error classifier & line extractor |
| 3 | **AI Multi-Language Code Translator** | B2C Developers | `POST /api/v1/ai-learning/translate` | Preserves snippet + TS annotation strip |
| 4 | **AI SQL Query Builder & Optimizer** | B2C Developers | `POST /api/v1/ai-learning/sql` | Schema-aware SQLite static analyzer |
| 5 | **AI Test Failure Diagnoser** | B2C & Recruiters | `POST /api/v1/ai-learning/diagnose-failure` | Category & dry-run template diagnoser |
| 6 | **Personalized AI Study Roadmap** | B2C Developers | `POST /api/v1/ai-learning/roadmap` | Deterministic weak-tag 7-day planner |
| 7 | **AI Code Coach & Big-O Profiler** | B2C Developers | `POST /api/v1/code-coach/analyze` | Static loop-depth & code-smell scanner |
| 8 | **AI Video Interview Grading Engine** | B2B Recruiters | `server/src/lib/aiInterview.ts` | Keyword-stemming & depth rubric |
| 9 | **Hiring Panel Decision & Safety Guardrail** | B2B Recruiters | `POST /api/v1/interviews/:id/sessions/:sid/review` | Integrity-capped rule synthesis |
| 10 | **Real-Time AI Proctoring (Interviews + Exams)** | B2B & Admins | `useInterviewProctor` & `AttemptProctorHud` | Motion/brightness fallback |
| 11 | **AI Resume Analyzer (6-Pillar ATS Score)** | B2C Candidates | `POST /api/v1/resumes/analyses` | Deterministic 0–100 rubric scorer |
| 12 | **AI Resume Writing Assistant (16 Actions)** | B2C Candidates | `POST /api/v1/resumes/ai/assist` | Templates for core rewrite/skill actions |
| 13 | **AI Multimodal Vision OCR (Image Resumes)** | B2C Candidates | `POST /api/v1/resumes/extract-file` | PDF text & plain-text extraction |
| 14 | **Job-to-Resume Tailoring & Skill Gap Match** | B2C Candidates | `POST /api/v1/resumes/fetch-url` + `JobTailorModal` | Client/server skill-matcher |

> Status check endpoint: `GET /api/v1/ai-learning/status` reports whether AI is enabled, the active provider, and the configured model name.

---

### 1. AI Code Practice, Playground & Learning Suite (`/api/v1/ai-learning`)

The newest major addition to SkillGauge ([`server/src/modules/learning-ai/`](server/src/modules/learning-ai/)) brings **six cohesive AI learning tools** directly into the Practice Arena, the 10-language Playground, the dedicated Study Roadmap page, and even the Recruiter Submissions view.

#### 1.1 Socratic AI Hint Tutor (No-Spoiler Guided Coaching)
- **Where:** Practice Arena ([`SocraticTutorPanel.tsx`](frontend/src/components/practice/SocraticTutorPanel.tsx)) · **Endpoint:** `POST /api/v1/ai-learning/tutor`
- **How it works:** Rather than handing out copy-pasteable answers that short-circuit learning, the tutor coaches developers through a **4-level progressive hint ladder**:
  1. **Level 1 — Gentle Nudge:** Clarifying question about problem goals, inputs, and constraints without revealing data structures.
  2. **Level 2 — Conceptual Clue:** Points toward a helpful pattern, invariant, or data-structure category.
  3. **Level 3 — Structured Strategy:** Outlines 2–3 high-level conceptual steps or edge cases to inspect in the learner's current code.
  4. **Level 4 — Strong Nudge:** Pinpoints the exact reasoning gap or bug and offers a tiny pseudo-hint — still without writing the complete solution.
- **Safety & UX:** Accepts multi-turn conversation history (up to 20 messages) and the candidate's live code draft, returning a concise nudge, one focused `guidingQuestion`, a concrete `suggestedNextStep`, and `conceptsToThinkAbout`. A server-side **spoiler guard** (`enforceNoSpoilers`) actively intercepts and redacts fenced code blocks if an LLM accidentally tries to leak a full function implementation.

#### 1.2 AI Error & Stack-Trace Debugger
- **Where:** Playground AI Panel & Practice Arena ([`AiErrorDebuggerPanel.tsx`](frontend/src/components/ai/AiErrorDebuggerPanel.tsx)) · **Endpoint:** `POST /api/v1/ai-learning/debug`
- **How it works:** Feeds numbered source code, runtime/compile `errorMessage`, `stderr`, location metadata, and optional problem title across all **10 playground languages** (`javascript`, `typescript`, `python`, `go`, `java`, `sql`, `html`, `css`, `tailwind`, `reactmui`).
- **Output:** Returns the classified `errorType`, a 1–2 sentence `plainEnglishSummary`, exact `rootCause`, detected `lineNumber`, 1–4 pinpoint **before/after line fixes**, a complete corrected `fixedCode` snippet (one-click apply in the editor), and a `preventionTip`.
- **Offline fallback:** Pattern-classifies `TypeError`, `ReferenceError`/`NameError`, `SyntaxError`/`IndentationError`, `IndexError`/`ArrayIndexOutOfBounds`, `ZeroDivisionError`, `NullPointerException`/`NoneType`, and SQL errors while extracting line numbers via multi-language regexes.

#### 1.3 AI Multi-Language Code Translator
- **Where:** Playground AI Panel ([`PlaygroundAiPanel.tsx`](frontend/src/components/playground/PlaygroundAiPanel.tsx)) · **Endpoint:** `POST /api/v1/ai-learning/translate`
- **How it works:** Translates code idiomatically between any two distinct SkillGauge playground languages — letting developers port solutions across **JavaScript, TypeScript, Python, Go, Java, SQL, HTML5, CSS3, Tailwind CSS, and React + MUI**.
- **Runnable-output guarantees:** Enforces target-language conventions automatically (`package main` + `func main()` for Go, `public class Main` for Java, `function App()` using `mui.*` for React + MUI, SQLite dialect for SQL), and returns `notes`, `idiomsChanged`, and runtime `caveats` alongside clean unfenced code.

#### 1.4 AI SQL Query Builder, Explainer & Optimizer
- **Where:** Playground AI Panel (SQLite WASM mode) · **Endpoint:** `POST /api/v1/ai-learning/sql`
- **How it works:** Tightly integrated with the **in-browser SQLite WASM runtime**. Before calling the API, the UI automatically inspects the live database schema (`SELECT sql FROM sqlite_master ...`) and — in `explain`/`optimize` modes — runs `EXPLAIN QUERY PLAN` on the user's query so the AI reasons over the **actual tables, columns, and scan plan**.
- **Three Modes:**
  - `generate`: Natural language → runnable SQLite 3 query matching the active schema.
  - `explain`: Plain-English walkthrough of what a query returns, tables touched, and execution plan steps.
  - `optimize`: Identifies Cartesian products, missing `ON` predicates, `SELECT *` overhead, and missing `LIMIT` clauses, outputting actionable `joinFeedback`, `optimizationTips`, and ready-to-run `CREATE INDEX` statements.

#### 1.5 AI Test Failure Diagnoser (B2C Practice + B2B Recruiter Submissions)
- **Where:** Practice Test Results ([`TestResults.tsx`](frontend/src/components/practice/TestResults.tsx)) & Recruiter Submissions ([`/recruiter/submissions`](frontend/src/app/recruiter/submissions/page.tsx)) · **Endpoint:** `POST /api/v1/ai-learning/diagnose-failure`
- **How it works:** Instead of leaving developers staring at a red "Wrong Answer" badge, the diagnoser traces the candidate's **actual code** step-by-step against the failing test case (3–8 concise dry-run steps showing variable state and notes).
- **Failure Taxonomy:** Classifies errors into `wrong-answer`, `runtime-error`, `edge-case`, `off-by-one`, `type-mismatch`, or `timeout`, and returns `summary`, `rootCause`, `expectedVsActual`, and minimal `fixHints`.
- **Spoiler-Safe Hidden Cases:** When `isHidden: true`, the expected output literal is stripped before prompting so the AI explains the failing pattern and edge case without ever leaking secret test answers.
- **Recruiter Integration:** On `/recruiter/submissions`, recruiters can click to diagnose any candidate's assessment code submission against hidden evaluation results to speed up technical review.

#### 1.6 Personalized AI Study Roadmap
- **Where:** [`/study-roadmap`](frontend/src/app/study-roadmap/page.tsx) ([`StudyRoadmapClient.tsx`](frontend/src/components/roadmap/StudyRoadmapClient.tsx)) · **Endpoint:** `POST /api/v1/ai-learning/roadmap`
- **How it works:** Aggregates a learner's real cross-platform history:
  - **Practice Arena** solves, attempt counts, and best pass ratios per topic
  - **MCQ Certification Exams** (lazily graded against JSON question banks for accurate per-technology and topic percentages)
  - **Coding Competitions** pass rates and tags
- **Output:** Computes deterministic `weakTags` (with `high`/`medium`/`low` priority and score) and `strengths`, sets a `focusLevel` (`foundations`, `builder`, or `interview-ready`), and generates a **7-day weekly study plan** budgeted to the user's chosen `hoursPerWeek` (1–40 hrs). Every task validates `targetId` against SkillGauge's real curated problems and MCQ exams so recommendations link directly into executable pages with zero hallucinated IDs.

---

### 2. AI Code Coach & Big-O Complexity Profiler

- **Where:** Practice Arena ([`AiCodeCoachPanel.tsx`](frontend/src/components/practice/AiCodeCoachPanel.tsx)) · **Endpoint:** `POST /api/v1/code-coach/analyze` (`aiCoachRateLimiter`, `optionalAuth`)
- **Supported Languages:** JavaScript, TypeScript, Python, Go, Java
- **Discussion:** Goes beyond "all tests passed" to provide mentor-grade code review:
  - Estimates **current Time & Space Big-O** (accounting for sorting, slicing/copying inside loops, recursion stacks, and hash maps) alongside **optimal complexity targets**.
  - Scores solution quality on a **0–100 readiness scale**.
  - Lists concrete **strengths**, **code smells**, **missed edge cases**, and **refactoring tips**.
  - Generates a clean, idiomatic **refactored solution** preserving the original function signature.
- **Offline Fallback:** Static loop-depth analyzer supporting Python indentation and brace-based languages (JS/TS/Go/Java), plus pattern checks for sorts, collections, early guards, debug logs, and `var` usage.

---

### 3. AI Video Interviews, Speech Pipelines & Hiring Recommendation Engine

- **Where:** Interview Room ([`/interview/[token]`](frontend/src/app/interview/[token]/page.tsx)), Recruiter Reports ([`/recruiter/interviews`](frontend/src/app/recruiter/interviews)) · **Core Engine:** [`server/src/lib/aiInterview.ts`](server/src/lib/aiInterview.ts)
- **End-to-End AI Pipeline:**
  - **Browser Speech-to-Text & Text-to-Speech:** Candidates hear questions read aloud via `useSpeechSynthesis` and answer naturally using live browser transcription (`SpeechRecognition` / `webkitSpeechRecognition`) accompanied by an animated `AudioWaveVisualizer` — zero third-party app installs.
  - **Per-Answer AI Grading:** Each spoken transcript is evaluated against the prompt, hints, expected keywords, model answer, hints used, speaking time, and proctoring signals. Produces a numeric `score`/`maxScore`, `verdict` (`EXCELLENT`, `GOOD`, `FAIR`, `WEAK`, `NO_ANSWER`), written `feedback`, `strengths`, `improvements`, `keywordHits`, `missingKeywords`, and a **0–1 confidence score**.
  - **Session-Level Hiring Panel Summary:** Synthesizes all question scores and integrity telemetry into an executive `summary`, `strengths`, `improvements`, pass/fail status, and hiring decision (`STRONG_HIRE`, `HIRE`, `MAYBE`, `NO_HIRE`).
  - **Recruiter Integrity Safety Guardrail:** Even if an LLM gives a positive technical evaluation, early termination or a session integrity score `< 70` overrides enthusiastic hiring recommendations (capping at `MAYBE` or forcing `NO_HIRE`).
  - **Re-Review Support:** Recruiters can re-run AI review on any session via `POST /api/v1/interviews/:id/sessions/:sessionId/review` (e.g., after configuring an API key or upgrading models).
  - **Offline Rubric Engine:** Scores keyword coverage (with basic stemming), depth vs. time budget, structural discourse markers, vocabulary richness, filler-word penalties, and hint penalties deterministically with zero external calls.

---

### 4. Real-Time AI Proctoring & Evidence Capture (Interviews + Assessments)

- **Where:** Video Interviews (`useInterviewProctor.ts`) and Timed Coding/MCQ Assessments ([`AttemptProctorHud.tsx`](frontend/src/components/candidate/AttemptProctorHud.tsx))
- **Video Interview Proctoring:**
  - Pre-flight camera and microphone verification with live preview.
  - Uses native `FaceDetector` API (with motion/brightness heuristics fallback) to detect **multiple faces**, **candidate absence / obscured face**, **suspected secondary devices**, and **poor lighting**.
  - Monitors ambient noise via **Web Audio RMS thresholds** for sustained second voices or background noise.
  - Tracks **fullscreen exits, tab switches, and copy/paste attempts** alongside compressed **base64 JPEG evidence snapshots** captured at violation moments (400 KB cap, larger JSON body limit on `/api/v1/interview-sessions`).
  - Server computes a **0–100 integrity score** and supports **critical violation auto-termination** with 0 marks.
- **Assessment Exam AI Proctoring HUD:**
  - Opt-in per assessment, toggleable directly by platform admins via `PATCH /api/v1/admin/assessments/:id/ai-proctoring`.
  - Runs a compact, minimizable webcam/microphone/face monitor overlay inside `AttemptRunner`, logging camera denial, multiple faces, and absence events into `AntiCheatingEvent`.

---

### 5. AI Resume Analyzer, 16-Action Writing Studio, Vision OCR & Job Tailoring

All resume AI endpoints live under `/api/v1/resumes` ([`server/src/modules/resumes/`](server/src/modules/resumes/)) and support **zero-login guest sessions** via `x-guest-id` as well as authenticated accounts.

- **6-Pillar ATS Scoring Engine (`POST /api/v1/resumes/analyses`):**
  - Accepts resumes from the **Visual Builder**, **uploaded files**, or **public URLs** (with SSRF protection and Google Drive/Dropbox link normalization).
  - Computes a **0–100 overall score** across 6 weighted pillars: **ATS Readability (25)**, **Experience Impact (25)**, **Skills (20)**, **Summary (10)**, **Education/Projects (10)**, and **Grammar (10)**.
  - Outputs ATS extraction health, heading checks, risk flags, contact verification, prioritized **action plan** (critical / high-impact / optional), and an optional **job-match report**.
- **AI Resume Writing Assistant — 16 Specialized Actions (`POST /api/v1/resumes/ai/assist`):**
  1. `improve-bullet` — action-verb rewrite stripping passive filler
  2. `xyz-bullet` — Google's XYZ formula (`Accomplished [X] as measured by [Y], by doing [Z]`)
  3. `generate-role-bullets` — 3 metric-driven accomplishment bullets for a target role
  4. `highlight-impact` — emphasizes measurable business & engineering outcomes
  5. `professional-tone` — polished executive phrasing
  6. `make-concise` — punchy, scannable tightening
  7. `make-clearer` — recruiter-friendly clarity pass
  8. `fix-grammar` — grammar, tense, spelling, and punctuation fixes
  9. `improve-summary` — sharpens 2–3 sentence summary
  10. `generate-summary` — drafts a tailored summary from scratch
  11. `generate-summary-variations` — 3 distinct options (*Impact*, *Architecture*, *Leadership*)
  12. `suggest-skills` — 10–15 ATS-friendly role skills
  13. `tailor-to-job` — aligns section text with JD keywords
  14. `tailor-bullets` — 3 JD-aligned accomplishment bullets
  15. `cover-letter` — concise (<250 word) tailored cover letter
  16. `interview-questions` — 6 tailored technical + behavioral questions
  *(Includes deterministic offline templates for core rewriting and skill-suggestion actions.)*
- **Multimodal Vision OCR (`POST /api/v1/resumes/extract-file`):**
  - Accepts image resumes (`.png`, `.jpg`, `.jpeg`, `.webp`) and uses `callLlmText` **multimodal vision** to transcribe headings, bullets, dates, contact info, skills, and work history verbatim.
  - Complements text-based PDF extraction (`pdf-parse` + fallback) and plain text / markdown uploads.
- **Job-to-Resume Tailoring & Keyword Matching (`JobTailorModal`, `ResumeJobTailorHero`, `POST /api/v1/resumes/fetch-url`):**
  - Imports job descriptions via pasted text or live URL fetch, calculates technical skill match percentage, surfaces missing keywords with one-click skill insertion, and chains directly into AI tailoring actions.

---

### AI Configuration & Environment Variables

Add any of the following to `server/.env` (optional — every feature still works offline via deterministic fallbacks if omitted):

```env
# Provider selection: "auto" (default), "gemini", or "openai"
AI_PROVIDER="auto"
AI_ENABLED="true"
AI_TIMEOUT_MS=45000

# Option 1: Google Gemini (auto-selected when GEMINI_API_KEY is set)
GEMINI_API_KEY="your-gemini-api-key"
GEMINI_MODEL="gemini-2.5-flash"

# Option 2: Any OpenAI-compatible endpoint (OpenAI, Groq, OpenRouter, Ollama, etc.)
AI_API_KEY="your-openai-compatible-key"
AI_BASE_URL="https://api.openai.com/v1"
AI_MODEL="gpt-4o-mini"
```

### Known AI Limitations & Planned AI Expansion

To stay transparent about current boundaries:
- Browser `SpeechRecognition` is Chromium-oriented (Firefox/Safari candidates may need server-side STT).
- Native `FaceDetector` is Chromium-only (other browsers fall back to motion/brightness heuristics).
- Scanned image-only PDFs are not yet OCR'd (standalone PNG/JPG/WEBP images use Vision OCR).
- Per-company AI token/cost metering in the `CreditTransaction` ledger is planned.

See **[`AI_FEATURES.md`](AI_FEATURES.md)** for the full catalog of **40 planned AI features** (conversational AI voice interviewer, multimodal snapshot vision proctoring, AI assessment & problem generator, AI written-answer auto-grader, semantic `pgvector` talent search, MOSS/AST plagiarism detection, and more).

---

## Other Platform Features (B2B & B2C)

Beyond AI, SkillGauge ships **23 backend domain modules**, **38 Prisma database models**, and dedicated Next.js App Router portals covering the entire hiring, assessment, and developer-growth lifecycle.

```mermaid
mindmap
  root((SkillGauge Platform))
    AI Suite
      6-Tool Learning AI Suite
      Big-O Code Coach
      Video Interview Grading
      Resume AI & Vision OCR
    Jobs & ATS Pipeline
      Global Job Board
      Branded Career Pages
      Custom Application Forms
      One-Click Exam/Interview Invite
    Assessment & Integrity
      Coding, MCQ & Written
      Server-Authoritative Timer
      Exam Hall Guard (Tab Lock)
      Anti-Cheating Audit Reports
    Execution & Sandboxing
      CodeRunner Proxy
      Local Node VM Sandbox
      Pyodide & SQLite WASM
      Web Worker & Live Iframe
    B2C Developer Suite
      10-Language Playground
      1000+ Practice Problems
      MCQ Certification Exams
      Contests & Leaderboards
    Enterprise & Admin
      4 RBAC Roles + Join Codes
      Credit Wallet & SSLCommerz
      Dual B2B/B2C Storefronts
      Audit Logs & Admin Controls
```

### 1. Job Board, Branded Career Pages & Ashby-Style Hiring Pipeline
- **Global Public Job Board (`/jobs`) & Company Career Pages (`/careers/[companySlug]`):** Discover open roles across companies with rich job descriptions, overview blocks, workplace type (`REMOTE`, `HYBRID`, `ON_SITE`), employment type (`FULL_TIME`, `PART_TIME`, `CONTRACT`, `INTERNSHIP`), seniority (`ENTRY`–`EXECUTIVE`), salary ranges, and equity/bonus info.
- **Custom Application Form Builder:** Recruiters attach tailored screening fields supporting `text`, `textarea`, `select`, `radio`, `boolean`, `number`, `file`, and `url` inputs.
- **Guest or Authenticated Applications (`/jobs/[id]` & `/candidate/applications`):** Candidates apply seamlessly whether signed in or browsing as guests, and logged-in candidates track every application status in one dashboard.
- **Pipeline Management & One-Click Screening (`/recruiter/jobs`):** Full applicant stage tracking (`APPLIED → SCREENING → SHORTLISTED → INTERVIEWING → OFFERED → HIRED / REJECTED / WITHDRAWN`), direct links to pre-configured assessments/interviews, and one-click actions to **invite applicants to an Assessment or AI Video Interview**.

### 2. Dual B2B & B2C Experience & Marketing Storefronts
- **Dedicated Audience Routes:** Tailored landing experiences for recruiters/enterprises ([`/b2b`](frontend/src/app/b2b/page.tsx)) and individual developers ([`/b2c`](frontend/src/app/b2c/page.tsx)), plus a unified homepage ([`/`](frontend/src/app/page.tsx)) featuring audience tabs, interactive hero showcases, Bento feature grid, workflow walkthrough, live job showcase, and `HomeRouteGuard`.

### 3. Exam Hall Guard & Anti-Cheating Proctoring
- **Real-Time Cross-Tab Locking ([`ExamHallGuard.tsx`](frontend/src/components/proctoring/ExamHallGuard.tsx), [`exam-tab-guard.ts`](frontend/src/lib/exam-tab-guard.ts)):** Uses `BroadcastChannel` (instant join/leave sync) paired with a `localStorage` heartbeat registry (resilient across reloads/crashes) to detect any other open SkillGauge tab in real time. While an exam, attempt, or interview is active, opening another tab, losing focus/visibility, or exiting fullscreen obscures and locks the viewport (keeping timers, answers, and media streams mounted) and **auto-unlocks** as soon as compliance is restored.
- **Server-Authoritative Clock:** Attempt start/expiration times are enforced exclusively by the backend database clock, preventing client-side time tampering and auto-submitting expired attempts.
- **Telemetry & Multi-Session Prevention:** Logs tab switches, window blurs, fullscreen exits, and copy/paste attempts; flags concurrent logins from differing IPs or user agents (`AttemptSession`); generates recruiter-ready anti-cheating audit timelines.

### 4. Authentication, Authorization & Security
- **4-Tier RBAC:** Strict middleware permissions separating `CANDIDATE`, `RECRUITER`, `COMPANY`, and `ADMIN`.
- **Friendly Company Join Codes:** Recruiters join organizations using human-readable codes (e.g., `TECHCOR-0001`).
- **Dedicated Onboarding Portals:** Separate registration flows for candidates (`/register/candidate`), recruiters (`/register/recruiter`), and companies (`/register/company`).
- **Dual-Token JWT Rotation & Email Verification:** Short-lived access tokens paired with hashed, revocable DB-persisted `RefreshToken` records, single-use hashed email verification tokens (Nodemailer/SMTP with auto-verify fallback for local dev), password reset/change flows, and soft deletion (`deletedAt`).

### 5. Company, Team & Credit Wallet Management
- **Organization Branding & Team Hierarchy:** Company profiles, logos, slugs, categories, and seat roles (`OWNER`, `ADMIN`, `MEMBER`).
- **Prepaid Credit Wallet & Ledger:** Companies hold credit balances debited on assessment/interview usage, backed by an immutable `CreditTransaction` audit ledger.

### 6. Problem & Question Bank Management
- **Multi-Format Authoring:** Supports **CODING**, **MCQ**, and **WRITTEN** questions with dual-layer test cases (visible examples + hidden grading cases), tags, categories, difficulty (`EASY`, `MEDIUM`, `HARD`), and time/memory limits.
- **Full-Text Search & Telemetry:** Indexed search across titles, descriptions, and tags, tracking attempts, solves, success rates, and average scores.
- **Curated Bank:** Seeded and script-verified **1,000+ problems** covering JavaScript, TypeScript, Python, React, Next.js, CSS, HTML, SQL, and DevOps.

### 7. Assessment Engine & Exam Workflows
- **Full Lifecycle & Access Policies:** Governed state machine (`DRAFT → PUBLISHED → ACTIVE → CLOSED → ARCHIVED`), supporting `PUBLIC`, `PRIVATE`, `INVITATION_ONLY`, and `ACCESS_CODE` access levels.
- **Configurable Exam Rules:** Duration, passing score, max attempts, per-candidate problem/option shuffling, section grouping, reusable **Assessment Templates**, one-click cloning, restore/archive, **candidate comparison** (`/assessments/:id/candidates/compare`), history, and result recalculation.

### 8. Code Execution & Hybrid Evaluation Engine
- **Pluggable Sandboxed Runner:** Decoupled `CodeRunner` interface supporting remote sandboxes (e.g., Judge0) plus an opt-in local Node.js `vm` sandbox (`ALLOW_LOCAL_SANDBOX="true"`) with CPU timeout budgets.
- **Hybrid Grading Workflow:** Instant automated evaluation for Coding and MCQ questions combined with manual recruiter grading queues for Written responses and automatic attempt score/rank recalculation.

### 9. Candidate Recruitment Workflows & Collaboration
- **Single-Use Secure Invitations:** Tokenized email invites (`PENDING → ACCEPTED → REJECTED → EXPIRED → COMPLETED`) bound to candidate email addresses.
- **Assessment Pipeline & Notes:** Candidate stage tracking (`INVITED → STARTED → COMPLETED → SHORTLISTED → INTERVIEW → HIRED → REJECTED`) plus shared or private internal recruiter notes (`notes/`).

### 10. Results, Analytics & Performance Reports
- **Detailed Scorecards:** Percentage, points, pass/fail status, percentile ranking, and skill-wise breakdowns.
- **Reporting & Exports:** Aggregated recruiter assessment reports with CSV export, Redis-cached company analytics dashboards, and automated candidate result emails.

### 11. Visual Resume Builder & ATS Templates
- **Structured JSON Builder (`/resume-builder`):** Form-driven authoring with real-time preview, font/accent/section reordering, immutable version snapshots (`ResumeVersion`), public shareable URLs (`/resumes/shared/:slug`), and print-ready PDF stylesheets.
- **Zero-Login Guest Mode:** Anonymous visitors can build, version, save, and analyze resumes immediately using browser-persistent guest sessions.

### 12. B2C Developer Suite: Playground, Practice, Exams & Competitions
- **10-Language Browser Playground (`/playground`):** Monaco-powered IDE running **JavaScript & TypeScript** (dedicated Web Worker), **Python** (CPython via Pyodide WASM), **SQL** (in-browser SQLite WASM with table viewer & schema introspection), **HTML/CSS/Tailwind/React+MUI** (live sandboxed iframe with console forwarding), and **Go/Java** (remote sandbox proxy).
- **Practice Arena (`/practice`):** LeetCode-style workspace with difficulty/topic filters, automated test runner, integrated **AI Code Coach**, **Socratic Tutor**, and **Test Failure Diagnoser**.
- **Standardized Technology Certification Exams (`/exams`):** Timed MCQ certification tracks with auth gate, instructions, Exam Hall Guard locking, and instant graded scorecards.
- **Coding Competitions (`/competitions`):** Timed contests with registration cards, guarded attempt workspaces, result breakdowns, and live leaderboards.

### 13. Payments, Billing & SSLCommerz Integration
- **Credit Package Store (`/recruiter/credits`):** Tiered credit packages integrated with **SSLCommerz** checkout (`success`, `fail`, `cancel` callbacks), an **idempotent IPN webhook** preventing duplicate credit allocation, and full transaction receipt history.

### 14. Platform Administration, Governance & Notification Hub
- **Admin Control Center (`/admin`):** Platform-wide revenue, active users, companies, problems, assessments, and payment monitoring.
- **Governance Controls:** Suspend/activate/reassign user roles, toggle **per-assessment AI proctoring**, review immutable **`AuditLog`** entries (actor, entity diff, IP, user agent, timestamp), and manage in-app notifications (`/notifications`) across invitations, results, and billing events.

---

## System Architecture

```mermaid
graph TD
    subgraph Client ["Frontend (Next.js 14 App Router)"]
        UI["React 18 + Tailwind CSS + Radix UI"]
        Monaco["Monaco Code Editor"]
        ClientSandbox["Web Worker | Pyodide WASM | SQLite WASM | Iframe"]
        Guard["Exam Hall Guard (BroadcastChannel + Heartbeat)"]
        Proctor["Browser AI Telemetry (FaceDetector + Web Audio + STT/TTS)"]
        State["Zustand + TanStack Query"]
    end

    subgraph API ["Backend API (Express 5 + TypeScript)"]
        Router["Domain Routers (/api/v1 — 23 Modules)"]
        Middlewares["Helmet | CORS | JWT RBAC | Zod | Rate Limiters | Request ID"]
        LlmGW["Unified LLM Gateway (llm.ts) + Offline Fallbacks"]
        RunnerProxy["CodeRunner Interface"]
    end

    subgraph Storage ["Data & Cache Layer"]
        PG[("PostgreSQL (Prisma 7 — 38 Models)")]
        RedisCache[("Redis (Optional Caching & Rate Limiting)")]
    end

    subgraph External ["External Services"]
        LLM["Google Gemini / OpenAI-Compatible API"]
        Mail["SMTP / Nodemailer"]
        PaymentGateway["SSLCommerz Payment Gateway"]
        RemoteSandbox["Judge0 / Go Playground / Isolated Runner"]
    end

    UI --> State
    Monaco --> ClientSandbox
    UI --> Guard
    UI --> Proctor
    State -->|REST API / Cookies| Router
    Router --> Middlewares
    Middlewares --> PG
    Middlewares --> RedisCache
    Middlewares --> LlmGW
    LlmGW --> LLM
    Router --> Mail
    Router --> PaymentGateway
    RunnerProxy --> RemoteSandbox
```

---

## End-to-End Platform Workflow

```mermaid
sequenceDiagram
    autonumber
    actor Recruiter as Recruiter / Company
    actor Candidate as Candidate / Developer
    participant Server as SkillGauge API
    participant AI as LLM Gateway / Fallbacks
    participant DB as PostgreSQL / Redis

    Recruiter->>Server: Publish Job Posting / Assessment / AI Video Interview
    Candidate->>Server: Apply via Career Page or Practice with AI Tutor & Roadmap
    Recruiter->>Server: Invite Candidate (Single-Use Secure Link)
    Candidate->>Server: Enter Exam Hall Guard & Complete Timed Test / Video Interview
    Server->>AI: Evaluate Transcripts / Diagnose Failures / Review Code
    AI-->>Server: Structured Scores, Big-O, Dry-Run Trace & Hiring Decision
    Server->>DB: Persist Results, Integrity Score & Audit Trail
    Server-->>Candidate: Result Scorecard & Feedback
    Server-->>Recruiter: Hiring Pipeline, Anti-Cheating Evidence & CSV Reports
```

---

## Engineering Highlights & Code Health

- **38 Prisma Models** across **23 domain-driven Express 5 modules** with strict TypeScript + Zod validation.
- **Zero Arbitrary Server Code Execution:** Candidate code never executes directly inside the main API process — it runs in client Web Workers / WASM, remote sandboxes, or opt-in isolated `vm` workers.
- **Resilient AI Testing:** Dedicated Vitest suites covering both the AI Code Coach ([`server/tests/coach.test.ts`](server/tests/coach.test.ts)) and the 6-tool Learning AI suite ([`server/tests/learning-ai.test.ts`](server/tests/learning-ai.test.ts)).
- **Request Correlation & Structured Logging:** Every HTTP request receives an `X-Request-Id` header logged alongside status code, duration, and user ID (without secrets).
- **Notable Operational Notes:**
  - The `/health` check route in [`server/src/app.ts`](server/src/app.ts) is currently commented out — re-enable it before deploying behind container/load-balancer health probes.
  - Rate-limiting anonymous guest identity creation in `server/src/modules/resumes/guestIdentity.ts` and supporting guest-to-account resume merging are recommended hardening items.

---

## Repository Structure

```text
SkillGauge/
├── frontend/                         # Next.js 14 App Router Frontend
│   ├── scripts/                      # Practice & question bank builders/verifiers
│   └── src/
│       ├── app/
│       │   ├── b2b/ & b2c/           # Audience-specific landing storefronts
│       │   ├── jobs/ & careers/      # Public job board & company career pages
│       │   ├── study-roadmap/        # Personalized AI 7-day study roadmap
│       │   ├── practice/             # Practice Arena (Code Coach, Tutor, Diagnoser)
│       │   ├── playground/           # 10-language browser IDE + AI tools panel
│       │   ├── exams/                # Standardized MCQ certification exams
│       │   ├── competitions/         # Timed coding contests & leaderboards
│       │   ├── interview/[token]/    # Proctored AI video interview room
│       │   ├── resume-builder/       # Visual resume authoring & versioning
│       │   ├── resume-analyzer/      # 6-pillar ATS analyzer & job matching
│       │   ├── resume-templates/     # ATS-optimized template gallery
│       │   ├── resume-dashboard/     # Saved resumes & analysis history
│       │   ├── candidate/            # Candidate dashboard, attempts & applications
│       │   ├── recruiter/            # Assessments, jobs, interviews, credits & reports
│       │   └── admin/                # Governance, AI proctoring toggle & audit logs
│       ├── components/
│       │   ├── ai/                   # Shared AI Error Debugger panel
│       │   ├── playground/           # Workspace & AI Debug/Translate/SQL panel
│       │   ├── practice/             # Socratic Tutor, Code Coach & TestResults
│       │   ├── roadmap/              # StudyRoadmapClient
│       │   ├── proctoring/           # ExamHallGuard & tab-restriction banners
│       │   ├── candidate/            # AttemptRunner & AttemptProctorHud
│       │   ├── interviews/           # Preflight, Runner, AudioWaveVisualizer
│       │   ├── jobs/                 # Rich job description editor & renderer
│       │   └── resume/               # Builder, preview, print & JobTailorModal
│       ├── hooks/                    # useInterviewProctor, useSpeechSynthesis, useJobs, etc.
│       ├── lib/                      # API clients, exam-tab-guard, playground runners
│       └── store/                    # Zustand stores (practice, exams, competitions, auth)
│
├── server/                           # Express 5 + TypeScript REST API
│   ├── prisma/                       # 38-model schema, migrations & seed script
│   ├── tests/                        # Vitest suites (coach.test.ts, learning-ai.test.ts)
│   └── src/
│       ├── app.ts / server.ts        # App pipeline & HTTP entry point
│       ├── config/                   # Zod-validated env config (incl. AI providers)
│       ├── middlewares/              # Auth/RBAC, validate, rateLimiters, error handler
│       ├── lib/                      # llm.ts, aiInterview.ts, codeRunner, prisma, redis, mailer, audit
│       ├── routes/                   # Consolidated /api/v1 router
│       └── modules/                  # 23 domain modules:
│           ├── learning-ai/          # Tutor, Debugger, Translator, SQL, Diagnoser, Roadmap
│           ├── coach/                # AI Code Coach & Big-O profiler
│           ├── interviews/           # Proctored video interviews & AI review
│           ├── resumes/              # Builder, ATS analyzer, 16 AI actions, Vision OCR
│           ├── jobs/                 # Job board, career pages & Ashby-style pipeline
│           ├── assessments/          # Assessment lifecycle, templates & sections
│           ├── attempts/             # Server-timed attempts & anti-cheating events
│           ├── anti-cheating/        # Integrity telemetry & risk reporting
│           ├── submissions/          # Code submission & sandbox dispatch
│           ├── evaluations/          # Automated & manual grading
│           ├── results/ & reports/   # Scorecards, rankings, skill breakdown & CSV
│           ├── analytics/            # Redis-cached assessment & company metrics
│           ├── problems/             # CODING/MCQ/WRITTEN question bank
│           ├── invitations/          # Single-use email invitations
│           ├── notes/ & notifications/
│           ├── companies/ & dashboard/
│           ├── payments/             # SSLCommerz checkout & IPN webhook
│           ├── auth/ & users/        # RBAC, JWT rotation, verification & profiles
│           └── admin/                # Platform governance & AI proctoring toggle
│
├── docs/AUTH_AND_EMAIL.md            # Authentication & email lifecycle guide
├── AI_FEATURES.md                    # Complete AI inventory + 40 planned AI features
├── ROADMAP.md                        # 25+ platform expansion roadmap
└── README.md                         # ← You are here
```

---

## Quick Start

### Option A — Full Monorepo Development (Recommended)

```bash
# 1. Install dependencies across root, frontend, and server
npm install

# 2. Configure environment files
cp server/.env.example server/.env
cp frontend/.env.example frontend/.env.local
# Optional: set GEMINI_API_KEY (or AI_API_KEY) in server/.env to enable live LLM responses.
# Without an API key, all AI features run on deterministic offline fallback engines.

# 3. Migrate & seed PostgreSQL
cd server
npm run db:migrate
npm run db:seed
cd ..

# 4. Run frontend and backend concurrently
npm run dev
```

- **Frontend:** `http://localhost:3000`
- **Backend API:** `http://localhost:5000`
- **Swagger Docs:** `http://localhost:5000/api/docs`

### Option B — Docker Compose (PostgreSQL + Redis + API)

```bash
cd server
cp .env.example .env
docker compose up -d
```

### Demo Seed Credentials

| Role | Default Email (`seed.ts`) | Password | Access Scope |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@skillgauge.local` | `Admin123!` | Platform governance, AI proctoring toggle & audit logs |
| **Recruiter** | `recruiter@techcorp.dev` | `Recruit123!` | Jobs, assessments, AI interviews & reports |
| **Candidate** | `candidate@skillgauge.local` | `Candid8te!` | Practice, AI learning, exams, applications & resumes |

> Note: `server/.env.example` overrides the seed emails with `admin@devassess.local` / `candidate@devassess.local` if copied without editing. Adjust `SEED_*` values in `server/.env` as desired.

---

## API Overview

- **Base URL:** `http://localhost:5000`
- **Prefix:** `/api/v1`
- **Auth Header:** `Authorization: Bearer <accessToken>`
- **Standard Response Envelope:**

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

### Core Route Groups

| Domain | Route Prefix | Access Control | Highlights |
| :--- | :--- | :--- | :--- |
| **AI Learning Suite** | `/api/v1/ai-learning` | Public / Optional Auth | `status`, `tutor`, `debug`, `translate`, `sql`, `diagnose-failure`, `roadmap` |
| **AI Code Coach** | `/api/v1/code-coach` | Public / Optional Auth | Big-O complexity profiler, readiness score & refactored code |
| **Interviews** | `/api/v1/interviews` | Recruiter / Admin | Video interviews, bank picker, invitations, AI reports & re-review |
| **Interview Sessions** | `/api/v1/interview-sessions` | Public / Token | Candidate room, OTP email verification, violations, snapshots & submit |
| **Resumes & ATS** | `/api/v1/resumes` | Guest / User | Builder CRUD, versions, 6-pillar analysis, 16 AI actions, Vision OCR, URL fetch |
| **Jobs & Applications** | `/api/v1/jobs` | Public / Candidate / Recruiter | Job board, career pages, custom forms, pipeline & invite-to-exam/interview |
| **Auth & Users** | `/api/v1/auth`, `/api/v1/users` | Public / Bearer | Register, login, refresh rotation, verify-email, profile & password |
| **Companies & Reports** | `/api/v1/companies` | Recruiter / Admin | Company profile, join codes, team seats & company reports |
| **Problems** | `/api/v1/problems` | Recruiter / Admin | CODING, MCQ & WRITTEN CRUD, test cases & full-text search |
| **Assessments** | `/api/v1/assessments` | Recruiter / Admin | Lifecycle, duplication, archive/restore, candidate compare, analytics & reports |
| **Invitations & Attempts** | `/api/v1/invitations`, `/api/v1/attempts` | Recruiter / Candidate | Single-use invites, server-authoritative clock & anti-cheating events |
| **Submissions & Evaluations** | `/api/v1/submissions`, `/api/v1/evaluations` | Candidate / Recruiter | Sandbox execution, automated tests & manual written grading |
| **Results, Notes & Alerts** | `/api/v1/results`, `/api/v1/notes`, `/api/v1/notifications` | Role-scoped | Scorecards, rankings, internal recruiter notes & notification hub |
| **Payments** | `/api/v1/payments` | Recruiter / Admin | Credit packages, SSLCommerz checkout & idempotent IPN webhook |
| **Admin** | `/api/v1/admin` | Admin Only | Stats, users, companies, payments, audit logs & AI proctoring toggle |

---

## Sample AI & Platform API Payloads

### 1. Ask the Socratic AI Tutor (No Spoilers)
```http
POST /api/v1/ai-learning/tutor
Content-Type: application/json
```
```json
{
  "problemTitle": "Two Sum",
  "problemDescription": "Return indices of two numbers that add up to target.",
  "language": "typescript",
  "code": "function twoSum(nums: number[], target: number) {\n  for (let i = 0; i < nums.length; i++) {}\n}",
  "topics": ["Arrays", "Hash Maps"],
  "hintLevel": 2,
  "history": [],
  "userMessage": "How can I avoid a nested loop?"
}
```

### 2. Analyze Complexity with AI Code Coach
```http
POST /api/v1/code-coach/analyze
Content-Type: application/json
```
```json
{
  "problemTitle": "Contains Duplicate",
  "problemDescription": "Return true if any value appears at least twice in the array.",
  "language": "javascript",
  "code": "function containsDuplicate(nums) {\n  return new Set(nums).size !== nums.length;\n}"
}
```

### 3. Generate a SQLite Query from Natural Language
```http
POST /api/v1/ai-learning/sql
Content-Type: application/json
```
```json
{
  "mode": "generate",
  "prompt": "Average salary per department sorted highest first",
  "schema": "CREATE TABLE departments (id INTEGER PRIMARY KEY, name TEXT);\nCREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, department_id INTEGER, salary INTEGER);"
}
```

### 4. Analyze a Resume Against a Job Description (Guest Mode)
```http
POST /api/v1/resumes/analyses
Content-Type: application/json
x-guest-id: guest-browser-uuid-1234
```
```json
{
  "source": "BUILDER",
  "resumeId": "<resume-uuid>",
  "jobDescription": "Seeking a Full Stack Developer experienced in React, TypeScript, Node.js, and PostgreSQL."
}
```

---

## Running Tests & Checks

```bash
# Backend unit tests (AI Code Coach & Learning AI suites)
cd server && npm test

# Backend & frontend type checking
cd server && npm run typecheck
cd frontend && npm run typecheck

# Verify curated practice & MCQ question banks
cd frontend && npm run verify:practice
cd frontend && npm run verify:banks
```

---

## Roadmap

- **[`AI_FEATURES.md`](AI_FEATURES.md)** — **40 planned AI expansions** organized across assessments, conversational voice interviews, multimodal vision proctoring, learning tools, career matching, recruiter copilots, analytics, and token metering.
- **[`ROADMAP.md`](ROADMAP.md)** — **25 strategic platform features** including live collaborative coding, WebSocket notifications, ATS integrations (Greenhouse/Lever), global Stripe/PayPal billing, and Git-repository project assessments.

---

## License

This project is licensed under the ISC License. All rights reserved.
