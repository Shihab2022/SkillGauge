# SkillGauge — Complete AI Features Inventory & Expansion Catalog

This document gives a single, accurate view of **every AI feature already implemented** in SkillGauge and **every AI feature you can add next**, grounded directly in the current codebase (`server/src` and `frontend/src`).

---

## Summary Count

| Category | Status | Count | Notes |
| :--- | :---: | :---: | :--- |
| **Already Implemented AI Systems** | Done | **8** | Covers **30+ concrete sub-capabilities** (e.g. 16 resume assist actions, dual-mode grading, vision OCR, proctoring HUD, Big-O coach) |
| A. AI Assessments, Question Authoring & Grading | Planned | **6** | Recruiter authoring, written grading, adaptive exams |
| B. AI Interviews & Conversational Agents | Planned | **6** | Voice interviewer, mock practice, Whisper STT |
| C. AI Integrity, Anti-Cheating & Plagiarism | Planned | **5** | Vision proctoring, screen-share scan, MOSS/LLM detection |
| D. AI Code Practice, Playground & Learning | Planned | **6** | Socratic hints, debugger, translator, SQL assistant |
| E. AI Resume, Career & Job Matching | Planned | **5** | Structured PDF import, GitHub review, smart job match |
| F. AI Recruiter & Hiring Copilot | Planned | **5** | Auto-shortlisting, `pgvector` search, JD writer, briefs |
| G. AI Analytics, Reporting & Insights | Planned | **4** | Ask-your-data copilot, benchmarks, contest editorials |
| H. AI Trust, Ops, Cost Control & i18n | Planned | **3** | Prompt-injection guard, token metering, translation |
| **New AI Features You Can Add** | **Planned** | **40** | Grouped by domain, priority, effort, and hook-in module |
| **Total AI Feature Modules** | **All** | **48** | **8 Done + 40 Possible Additions** |

> **Doc sync note:** [`ROADMAP.md`](ROADMAP.md) still lists **AI Code Coach & Big-O Complexity Profiler** under future Phase 3.3, but it is **already implemented** in [`server/src/modules/coach/`](server/src/modules/coach/) and [`frontend/src/components/practice/AiCodeCoachPanel.tsx`](frontend/src/components/practice/AiCodeCoachPanel.tsx).

---

## Part 1 — AI Features Already Done (8 Systems)

All server-side AI features share one design principle: **LLM-first with deterministic offline fallback**, so SkillGauge stays functional even when no API key is configured or a provider quota fails.

```mermaid
flowchart LR
    Config["server/src/config/index.ts<br>(AI_PROVIDER / GEMINI_API_KEY / AI_API_KEY)"] --> Gateway["server/src/lib/llm.ts<br>(Text, JSON Mode, Vision)"]
    Gateway --> Gemini["Google Gemini API<br>(default: gemini-2.5-flash)"]
    Gateway --> OpenAI["OpenAI-Compatible API<br>(default: gpt-4o-mini)"]
    Gateway -.->|null on error / disabled| Fallback["Deterministic Offline Engines<br>(Rubric / Heuristic / Scoring)"]

    Gateway --> Coach["Code Coach & Big-O"]
    Gateway --> Interview["Video Interview Grading"]
    Gateway --> ResumeAI["Resume Analyzer & 16 Assist Actions"]
    Gateway --> OCR["Image Resume Vision OCR"]
```

### 1. Unified Multi-Provider LLM Gateway
- **Status:** Done
- **Files:** [`server/src/lib/llm.ts`](server/src/lib/llm.ts), [`server/src/config/index.ts`](server/src/config/index.ts)
- **What it does:**
  - Supports **Google Gemini** native REST API (`gemini-2.5-flash` default) and **OpenAI-compatible** `/chat/completions` APIs (`gpt-4o-mini` default) with `AI_PROVIDER=auto|gemini|openai`.
  - Auto-detects Gemini keys (e.g., `AIza...`).
  - Supports **plain text**, **strict JSON mode** (with markdown code-fence stripping & JSON recovery), and **multimodal vision** (`imageBase64` + `imageMime`).
  - Gracefully returns `null` when disabled, missing key, timed out, or errored so callers fall back cleanly.

### 2. AI Code Coach & Big-O Complexity Profiler
- **Status:** Done
- **Files:** [`server/src/modules/coach/coach.routes.ts`](server/src/modules/coach/coach.routes.ts), [`coach.service.ts`](server/src/modules/coach/coach.service.ts), [`coach.validation.ts`](server/src/modules/coach/coach.validation.ts), [`frontend/src/lib/api/codeCoach.ts`](frontend/src/lib/api/codeCoach.ts), [`frontend/src/components/practice/AiCodeCoachPanel.tsx`](frontend/src/components/practice/AiCodeCoachPanel.tsx)
- **Endpoint:** `POST /api/v1/code-coach/analyze` (rate-limited via `aiCoachRateLimiter`, `optionalAuth`)
- **What it does:**
  - Reviews Practice Arena code in 5 languages (`javascript`, `typescript`, `python`, `go`, `java`).
  - Returns **time & space Big-O complexity**, explanation, **optimal complexity targets**, **0–100 readiness score**, strengths, code smells, missed edge cases, refactoring tips, and a **refactored idiomatic solution**.
  - Treats candidate code and problem text as untrusted data to reduce prompt injection.
  - **Offline fallback:** static loop-depth analyzer (JS/TS/Python/Go/Java), sort/collection/early-guard/debug-log/`var` detector.

### 3. AI Video Interview Grading & Hiring Recommendation Engine
- **Status:** Done
- **Files:** [`server/src/lib/aiInterview.ts`](server/src/lib/aiInterview.ts), [`server/src/modules/interviews/interviews.routes.ts`](server/src/modules/interviews/interviews.routes.ts), [`frontend/src/components/interviews/InterviewRunner.tsx`](frontend/src/components/interviews/InterviewRunner.tsx), [`frontend/src/hooks/useSpeechSynthesis.ts`](frontend/src/hooks/useSpeechSynthesis.ts)
- **Endpoints:** `/api/v1/interviews/:id/sessions/:sessionId` & `POST /api/v1/interviews/:id/sessions/:sessionId/review` (re-review)
- **What it does:**
  - **Per-answer AI review:** grades spoken transcript against prompt, hints, expected keywords, model answer, hints used, and speaking time → outputs `score`, `maxScore`, `verdict` (`EXCELLENT`, `GOOD`, `FAIR`, `WEAK`, `NO_ANSWER`), `feedback`, `strengths`, `improvements`, `keywordHits`, `missingKeywords`, and `confidence` (0–1).
  - **Session-level hiring panel summary:** synthesizes all answers + proctoring integrity signals → outputs executive `summary`, `strengths`, `improvements`, pass/fail status, and decision (`STRONG_HIRE`, `HIRE`, `MAYBE`, `NO_HIRE`).
  - **Safety guardrail:** early termination or integrity score `< 70` overrides enthusiastic LLM recommendations (caps at `MAYBE` or forces `NO_HIRE`).
  - **Browser Speech-to-Text & Text-to-Speech:** live transcription via `SpeechRecognition` / `webkitSpeechRecognition` and question read-aloud via `useSpeechSynthesis`.
  - **Offline fallback:** deterministic rubric scoring keyword coverage (with basic stemming), depth vs. time budget, structure markers, vocabulary richness, filler-word penalty, and hint penalty.

### 4. Real-Time AI Proctoring & Evidence Capture (Interviews + Assessments)
- **Status:** Done
- **Files:** [`frontend/src/hooks/useInterviewProctor.ts`](frontend/src/hooks/useInterviewProctor.ts), [`frontend/src/components/attempts/AttemptProctorHud.tsx`](frontend/src/components/attempts/AttemptProctorHud.tsx), [`frontend/src/components/proctoring/`](frontend/src/components/proctoring/), [`server/src/modules/anti-cheating/anti-cheating.service.ts`](server/src/modules/anti-cheating/anti-cheating.service.ts)
- **Endpoints:** `POST /api/v1/interview-sessions/:token/violations`, assessment `antiCheating` events
- **What it does:**
  - **Video interview proctoring:** webcam + mic checks, native `FaceDetector` API (with motion/brightness fallback), detects multiple faces, candidate absence/obscured face, suspected second device, sustained ambient noise (Web Audio RMS threshold), poor lighting, fullscreen exits, tab switches, and copy/paste.
  - **Evidence snapshot capture:** stores compressed base64 JPEG frames (up to 3 per question + violation-moment frame, 400 KB cap) for recruiter review.
  - **Server-side integrity & termination:** server computes integrity score (0–100) and can auto-terminate on critical violations with 0 marks.
  - **Assessment Exam AI Proctoring HUD:** opt-in per-assessment (`questionConfig.aiProctored`) webcam/mic/face monitor logging `MULTIPLE_FACES_DETECTED` and absence warnings.

### 5. AI Resume Analyzer & 6-Pillar ATS Scoring Engine
- **Status:** Done
- **Files:** [`server/src/modules/resumes/ai.service.ts`](server/src/modules/resumes/ai.service.ts), [`analysis.service.ts`](server/src/modules/resumes/analysis.service.ts), [`scoring.ts`](server/src/modules/resumes/scoring.ts)
- **Endpoint:** `POST /api/v1/resumes/analyses` (supports guest mode via `x-guest-id`, rate-limited)
- **What it does:**
  - Analyzes resumes from the **Visual Builder**, **uploaded file**, or **public URL** (with SSRF protection and Google Drive/Dropbox link normalization).
  - Optionally compares against a saved or pasted **Job Description**.
  - Returns **0–100 overall score**, **6 category scores** (`atsReadability` 25, `experience` 25, `skills` 20, `summary` 10, `educationProjects` 10, `grammar` 10), ATS extraction/headings/risks/contact checks, content feedback, keyword presence notes, prioritized **action plan** (critical / high-impact / optional), and **job match report**.
  - **Offline fallback:** deterministic rubric scorer (`buildDeterministicReport`).

### 6. AI Resume Writing Assistant (16 Specialized Actions)
- **Status:** Done
- **Files:** [`server/src/modules/resumes/ai.service.ts`](server/src/modules/resumes/ai.service.ts), [`resume.validation.ts`](server/src/modules/resumes/resume.validation.ts)
- **Endpoint:** `POST /api/v1/resumes/ai/assist`
- **All 16 implemented actions:**
  1. `improve-bullet` — rewrite with high-impact action verbs
  2. `xyz-bullet` — rewrite using Google's XYZ formula (`Accomplished [X] as measured by [Y], by doing [Z]`)
  3. `generate-role-bullets` — generate 3 role-specific accomplishment bullets
  4. `highlight-impact` — emphasize measurable business & technical outcomes
  5. `professional-tone` — executive, polished phrasing
  6. `make-concise` — punchy, scannable tightening
  7. `make-clearer` — recruiter-friendly clarity rewrite
  8. `fix-grammar` — grammar, tense, spelling, and punctuation fixes
  9. `improve-summary` — sharpen 2–3 sentence summary
  10. `generate-summary` — write tailored summary from scratch
  11. `generate-summary-variations` — generate 3 variations (Impact, Architecture, Leadership)
  12. `suggest-skills` — suggest 10–15 ATS-friendly role skills
  13. `tailor-to-job` — align section text with job description keywords
  14. `tailor-bullets` — generate 3 JD-aligned bullets
  15. `cover-letter` — generate concise (<250 word) tailored cover letter
  16. `interview-questions` — generate 6 tailored technical + behavioral questions
- **Offline fallback:** deterministic templates for `suggest-skills`, `xyz-bullet`, `generate-role-bullets`, `generate-summary-variations`, `improve-bullet`, `improve-summary`, and `generate-summary`.

### 7. AI Multimodal Vision OCR for Image Resumes
- **Status:** Done
- **Files:** [`server/src/modules/resumes/analysis.service.ts`](server/src/modules/resumes/analysis.service.ts)
- **Endpoint:** `POST /api/v1/resumes/extract-file`
- **What it does:**
  - Accepts image resumes (`.png`, `.jpg`, `.jpeg`, `.webp`) and uses the LLM's **multimodal vision API** (`callLlmText` with `imageBase64`) to transcribe headings, bullets, dates, contact info, skills, and work history verbatim.
  - Also supports text-based PDF extraction (`pdf-parse` + regex stream fallback) and plain text / markdown files.

### 8. Job-to-Resume Tailoring & Keyword Match Workflow
- **Status:** Done
- **Files:** [`frontend/src/components/resume/JobTailorModal.tsx`](frontend/src/components/resume/JobTailorModal.tsx), [`frontend/src/components/resume/ResumeJobTailorHero.tsx`](frontend/src/components/resume/ResumeJobTailorHero.tsx), [`frontend/src/lib/skills-matcher.ts`](frontend/src/lib/skills-matcher.ts)
- **What it does:**
  - Accepts pasted JD text or live URL fetch (`POST /api/v1/resumes/fetch-url`).
  - Computes technical skill match percentage, highlights missing skills with one-click add-to-skills, and chains directly into AI tailoring actions.

### Known Gaps in Existing AI (High-ROI Fix Targets)
- Browser `SpeechRecognition` is **unsupported in Firefox/Safari** → candidates get no transcript unless server-side STT is added (see #9 below).
- Browser native `FaceDetector` is **Chromium-only** → proctoring degrades to motion/brightness heuristics elsewhere (see #13 below).
- Scanned image-only PDFs cannot be OCR'd yet (only standalone PNG/JPG/WEBP images use Vision OCR).
- `aiInterview.ts` uses simple substring/stemming for offline keyword matching rather than semantic embeddings.
- No per-company AI token/cost metering exists yet in the credit wallet ledger (`CreditTransaction`).

---

## Part 2 — 40 AI Features You Can Add to SkillGauge

Each feature lists **Target User**, **Priority**, **Complexity**, **AI Technique**, and the **existing module it plugs into**.

### A. AI Assessments, Question Authoring & Grading (6 Features)

| # | Feature | Target | Priority | Complexity | Hook-in Module & AI Technique |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 1 | **AI Assessment & Problem Generator (from JD/Prompt)** | Recruiter | High | Medium | `assessments/`, `problems/` — structured JSON LLM generates coding problems, MCQs, written prompts, starter boilerplate (JS/TS/Py/Go/Java), and hidden test cases |
| 2 | **AI Written / Essay Answer Auto-Grader** | Recruiter | High | Low–Med | `evaluations/` — LLM grades `WRITTEN` submissions against recruiter rubric with score suggestion, evidence quotes, and human-override workflow |
| 3 | **AI Edge-Case Test Suite Synthesizer** | Recruiter | High | Medium | `problems/` — inspects problem statement + solution code to propose missing boundary, empty, duplicate, overflow, and timeout test cases |
| 4 | **AI Difficulty & Tag Auto-Calibrator** | Recruiter / Admin | Medium | Low | `problems/`, `analytics/` — combines problem text + real `Attempt`/`Submission` pass rates to flag mislabeled `EASY`/`MEDIUM`/`HARD` items |
| 5 | **AI MCQ Distractor & Explanation Generator** | Recruiter | Medium | Low | `problems/`, `exams/`, `competitions/` — creates plausible wrong answers and post-exam learning explanations for every question |
| 6 | **Adaptive Testing Engine (CAT)** | Recruiter / B2C | Medium | High | `attempts/`, `exams/` — selects next question difficulty dynamically based on candidate's live accuracy & response speed (IRT + AI selection) |

### B. AI Interviews & Conversational Agents (6 Features)

| # | Feature | Target | Priority | Complexity | Hook-in Module & AI Technique |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 7 | **Conversational AI Voice Interviewer** | B2B & B2C | High | High | `interviews/` — OpenAI Realtime API or Gemini Live API conducts natural two-way spoken interviews and asks dynamic follow-ups based on what the candidate just said |
| 8 | **Candidate AI Practice Mock Interviews (B2C)** | Candidate | High | Low–Med | `interviews/`, `aiInterview.ts` — self-serve mock room reusing the existing grading engine, returning private scorecard & model-answer comparison |
| 9 | **Server-Side Speech-to-Text (Whisper / Gemini Audio)** | B2B & B2C | High | Low–Med | `interviews/` — transcribes recorded audio server-side so **Firefox/Safari** and accented technical terms work accurately with timestamps |
| 10 | **AI Technical Fact-Checker for Interview Claims** | Recruiter | Medium | Medium | `aiInterview.ts` — flags confident-sounding but technically incorrect claims in transcripts with concise verification notes for hiring panels |
| 11 | **AI Communication & Delivery Coach** | Candidate | Medium | Low | `aiInterview.ts` — measures words-per-minute, filler-word density, pause timing, STAR-method structure, and clarity trend across mock sessions |
| 12 | **Resume + JD Personalized Interview Generator** | Recruiter | High | Low–Med | `interviews/`, `resumes/`, `jobs/` — generates tailored screening questions probing a specific candidate's claimed projects & skill gaps |

### C. AI Integrity, Anti-Cheating & Plagiarism Detection (5 Features)

| # | Feature | Target | Priority | Complexity | Hook-in Module & AI Technique |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 13 | **Multimodal Vision Proctoring on Snapshots** | Recruiter | High | Low–Med | `interviews/` + `llm.ts` (vision already built!) — sends captured JPEG violation frames to Gemini/OpenAI Vision to detect phones, multiple people, notes, or looking away across **all browsers** |
| 14 | **Screen-Share AI Cheating Detector** | Recruiter | Medium | High | `attempts/`, `anti-cheating/` — periodic screen-share frames inspected by Vision LLM for ChatGPT/Copilot/StackOverflow/secondary IDE windows |
| 15 | **AI-Generated Code & Paste Stylometry Detector** | Recruiter | High | Medium | `submissions/`, `anti-cheating/` — fuses keystroke burst/paste telemetry, coding style shifts, and LLM classifier to produce an explainable suspicion score (never auto-rejects alone) |
| 16 | **Semantic Code Plagiarism & Similarity Engine** | Recruiter | High | Medium | `submissions/` — AST normalization + winnowing (MOSS-style) + code embeddings to detect copied or renamed solutions across candidates in the same assessment/competition |
| 17 | **AI Integrity Risk Briefing Generator** | Recruiter | Medium | Low | `anti-cheating/`, `reports/` — turns raw `AntiCheatingEvent` logs + `AttemptSession` IP/UA conflicts into a plain-English risk summary with recommended recruiter action |

### D. AI Code Practice, Playground & Learning (6 Features)

| # | Feature | Target | Priority | Complexity | Hook-in Module & AI Technique |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 18 | **Socratic AI Hint Tutor (No Spoilers)** | Candidate | High | Low | `practice/` — multi-turn step-by-step tutor giving progressively stronger nudges without leaking the full solution |
| 19 | **AI Error & Stack-Trace Debugger** | Candidate | High | Low | `playground/`, `practice/` — explains runtime errors, type errors, or `stderr` in plain language with pinpoint line-level fixes |
| 20 | **AI Multi-Language Code Translator** | Candidate | Medium | Low | `playground/` — converts code snippets across SkillGauge's 10 playground languages (e.g., JS ↔ TS ↔ Python ↔ Go ↔ Java) |
| 21 | **AI SQL Query Builder & Explainer** | Candidate | Medium | Low | `playground/` (in-browser SQLite WASM) — natural-language-to-SQL plus query plan & JOIN optimization feedback using the active table schema |
| 22 | **AI Test Failure Diagnoser** | Candidate | Medium | Low–Med | `practice/`, `submissions/` — explains *why* the candidate's code failed a specific hidden or visible test case using a step-by-step dry-run trace |
| 23 | **Personalized AI Study Roadmap & Recommender** | Candidate | Medium | Medium | `practice/`, `exams/`, `competitions/` — detects weak skill tags from attempt history and generates a weekly study plan with linked SkillGauge problems |

### E. AI Resume, Career & Job Matching (5 Features)

| # | Feature | Target | Priority | Complexity | Hook-in Module & AI Technique |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 24 | **AI Resume-to-Builder Auto-Importer (incl. Scanned PDFs)** | Candidate | High | Medium | `resumes/analysis.service.ts` — converts PDF/image resumes directly into structured `ResumeContent` JSON (personal, experience, education, skills, projects) to auto-populate the builder |
| 25 | **AI GitHub Repository & Portfolio Reviewer** | Candidate | Medium | Medium | `resumes/` — inspects a candidate's public GitHub repos (`personal.github`), summarizes real engineering signals, and drafts metric-backed resume bullets |
| 26 | **Semantic Resume-to-Job Feed Matcher** | Candidate | High | Medium | `jobs/`, `resumes/` — vector-matches public `/jobs` listings against candidate resume + verified exam badges to show fit % and why |
| 27 | **AI Resume-to-Exam & Practice Recommender** | Candidate | Medium | Low | `resumes/`, `exams/` — suggests SkillGauge certification exams and practice tracks based on missing skills vs. target role |
| 28 | **Multi-Tone Cover Letter & Outreach Studio** | Candidate | Low–Med | Low | `jobs/[id]`, `resumes/` — dedicated modal on job apply pages generating formal, startup, or concise referral messages tailored to the exact posting |

### F. AI Recruiter & Hiring Copilot (5 Features)

| # | Feature | Target | Priority | Complexity | Hook-in Module & AI Technique |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 29 | **AI Applicant Auto-Screening & Ranking** | Recruiter | High | Medium | `jobs/` — scores every `/jobs` applicant against JD requirements using resume + assessment score + interview score with explainable pros/cons |
| 30 | **Semantic Talent Pool Search (`pgvector`)** | Recruiter | High | Medium | `resumes/`, `results/`, `interviews/` — natural-language candidate search (e.g., *"Node.js + PostgreSQL devs with >80% SQL score and strong system design"*) via PostgreSQL `pgvector` embeddings |
| 31 | **AI Job Description Writer & Bias Checker** | Recruiter | Medium | Low | `jobs/` (`/recruiter/jobs/new`) — drafts crisp JDs, flags exclusionary/biased language, and recommends which SkillGauge assessment to attach |
| 32 | **AI Candidate Executive Brief (1-Page Dossier)** | Recruiter | High | Low–Med | `reports/`, `results/`, `interviews/` — merges exam scorecard, Code Coach quality, video interview summary, proctoring risk, and recruiter notes into one shareable hiring brief |
| 33 | **AI Candidate Communication Composer** | Recruiter | Low–Med | Low | `invitations/`, `jobs/` — generates personalized invites, constructive rejections, follow-ups, and offer messages |

### G. AI Analytics, Reporting & Platform Intelligence (4 Features)

| # | Feature | Target | Priority | Complexity | Hook-in Module & AI Technique |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 34 | **Natural-Language Analytics Copilot ("Ask Your Data")** | Recruiter / Admin | Medium | Medium | `analytics/`, `reports/`, `dashboard/` — answers questions over company hiring metrics using safe, read-only SQL/tool-calling + chart config output |
| 35 | **AI Cohort & Question Health Insights** | Recruiter | Medium | Low–Med | `analytics/` — automatically surfaces ambiguous questions, high drop-off points, and team-wide skill gaps across completed assessments |
| 36 | **AI Personalized Post-Exam Feedback Email** | Candidate / Recruiter | Medium | Low | `results/`, `mailer.ts` — replaces static score emails with tailored strengths, weak topics, and recommended practice links |
| 37 | **AI Competition Editorial & Recap Generator** | Admin / Recruiter | Low–Med | Low | `competitions/` — auto-drafts multi-language solution editorials and contest highlight summaries after a competition ends |

### H. AI Trust, Ops, Cost Control & Multilingual (3 Features)

| # | Feature | Target | Priority | Complexity | Hook-in Module & AI Technique |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 38 | **Centralized AI Prompt-Injection & Moderation Guard** | Platform | High | Low–Med | `lib/llm.ts` — strips/isolates untrusted user content, validates structured outputs with Zod, and blocks abusive/off-policy generated text before persistence |
| 39 | **AI Token Metering, Model Routing & Credit Billing** | Admin / Business | High | Medium | `lib/llm.ts`, `payments/` (`CreditTransaction`), `admin/` — tracks tokens/cost per company, routes simple tasks to Gemini Flash / `gpt-4o-mini` and complex tasks to Pro/4o, caches repeated prompts in Redis, and monetizes heavy AI usage |
| 40 | **AI Multilingual Assessment & Feedback Translation** | Global / B2C | Medium | Low–Med | `problems/`, `interviews/`, `resumes/` — translates problem statements, hints, and feedback (e.g., English ↔ Bangla) while preserving code blocks and technical identifiers |

---

## Recommended Architecture for Scaling AI in SkillGauge

```mermaid
flowchart TD
    UI["Next.js Frontend<br>(Practice, Interviews, Jobs, Resumes, Recruiter)"] --> API["Express 5 API Modules"]
    API --> Guard["AI Guard & Router<br>(Zod + Prompt Hygiene + Credit Metering)"]
    Guard --> Cache[("Redis Prompt Cache")]
    Guard --> Fast["Fast Tier<br>(Gemini 2.5 Flash / GPT-4o-mini)"]
    Guard --> Deep["Reasoning / Vision Tier<br>(Gemini Pro / GPT-4o / Realtime)"]
    Guard --> Vector[("PostgreSQL + pgvector<br>(Resume, Job & Transcript Embeddings)")]
    Guard --> Fallback["Deterministic Fallback Engines<br>(Always Available Offline)"]
```

---

## Suggested Top 10 Build Order (Highest ROI First)

| Order | Feature (#) | Why Build First | Est. Effort |
| :---: | :--- | :--- | :---: |
| 1 | **Multimodal Vision Proctoring (#13)** | Reuses existing `llm.ts` vision support + existing JPEG snapshots; fixes Chromium-only `FaceDetector` gap | 2–3 days |
| 2 | **AI Practice Mock Interviews (#8)** | Reuses existing `interviews/` UI + `aiInterview.ts` rubric engine; instant B2C growth feature | 3–4 days |
| 3 | **Server-Side STT with Whisper / Gemini Audio (#9)** | Unblocks Firefox/Safari interview transcripts and raises AI grading accuracy | 2–3 days |
| 4 | **AI Written Answer Auto-Grader (#2)** | Cuts recruiter manual grading bottlenecks in `evaluations/` | 2–3 days |
| 5 | **AI Assessment & Problem Generator (#1)** | Signature B2B recruiter wow-feature (paste JD → ready-to-publish test) | 4–5 days |
| 6 | **AI Resume-to-Builder Auto-Importer (#24)** | Turns uploaded PDF/image resumes straight into editable builder JSON | 3–4 days |
| 7 | **Socratic AI Hint Tutor & Error Debugger (#18, #19)** | Complements the already-shipped Code Coach inside `practice/` & `playground/` | 3–4 days |
| 8 | **AI Applicant Screening & Executive Brief (#29, #32)** | Ties together `jobs/` + `assessments/` + `interviews/` into one recruiter decision view | 4–5 days |
| 9 | **Semantic Talent Pool Search with `pgvector` (#30)** | High-ticket enterprise differentiator once resumes/transcripts are embedded | 5–6 days |
| 10 | **AI Token Metering & Model Routing (#39)** | Protects margins and enables monetizing AI features via `CreditTransaction` | 3–4 days |
