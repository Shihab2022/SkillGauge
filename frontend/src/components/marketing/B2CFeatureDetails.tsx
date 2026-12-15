"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  FileText,
  Flame,
  Terminal,
  Timer,
  Trophy,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { IMPLEMENTED_FEATURE_MODULES } from "@/lib/marketing";
import { cn } from "@/lib/utils";

const B2C_MODULES = IMPLEMENTED_FEATURE_MODULES.filter((m) => m.category === "b2c");

const ICON_MAP: Record<string, React.ElementType> = {
  Code2,
  Terminal,
  Award,
  FileText,
  Trophy,
  Briefcase,
};

/**
 * Rich B2C Bento Showcase + Detailed B2C Module Directory.
 * Focused exclusively on developer & candidate capabilities.
 */
export function B2CFeatureDetails() {
  return (
    <div className="space-y-14">
      {/* Interactive Bento Micro-UI Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
        {/* CARD 1: Practice Arena (7 cols) */}
        <div className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-b from-card via-card to-primary-500/[0.03] p-5 sm:p-6 lg:col-span-7 lg:p-8 shadow-card transition-all duration-300 hover:border-primary-500/40 hover:shadow-pop">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-500/25 bg-primary-500/10 px-3 py-1 text-xs font-semibold text-primary-700 dark:text-primary-300">
                <Code2 className="size-3.5" />
                1,146+ Practice Challenges
              </span>
              <span className="font-mono text-xs font-bold text-foreground">
                Monaco + AI Code Coach
              </span>
            </div>

            <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              Developer Practice Arena
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground max-w-xl">
              Master Easy, Medium, and Hard problems across algorithms, data structures, SQL, and
              full-stack engineering. Pass hidden test suites in your browser, then profile Big-O
              complexity and refactoring with AI Code Coach.
            </p>

            {/* Micro-UI */}
            <div className="mt-6 space-y-2 rounded-2xl border border-border/70 bg-muted/30 p-3 text-xs">
              {[
                { id: "1", title: "Two Sum", tag: "Hash Map", diff: "Easy", tone: "text-emerald-600 dark:text-emerald-400", acc: "94.2%" },
                { id: "42", title: "Trapping Rain Water", tag: "Two Pointers", diff: "Hard", tone: "text-rose-600 dark:text-rose-400", acc: "41.8%" },
                { id: "146", title: "LRU Cache Design", tag: "Linked List", diff: "Medium", tone: "text-amber-600 dark:text-amber-400", acc: "68.5%" },
              ].map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-2 rounded-xl bg-card px-3.5 py-2.5 border border-border/60 text-xs shadow-sm"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono text-muted-foreground font-semibold">#{p.id}</span>
                    <span className="font-bold text-foreground truncate">{p.title}</span>
                    <span className="hidden sm:inline rounded bg-muted px-2 py-0.5 text-[10px] font-mono text-muted-foreground">
                      {p.tag}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className={cn("font-bold text-[11px] uppercase", p.tone)}>{p.diff}</span>
                    <span className="text-muted-foreground text-[11px] font-mono">{p.acc}</span>
                  </div>
                </div>
              ))}
              <div className="pt-1.5 flex items-center justify-between text-[11px] text-muted-foreground px-1 font-mono">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-primary-500" />
                  12/12 Hidden Tests · AI Coach: O(n) Time / O(n) Space
                </span>
                <span className="text-primary-600 dark:text-primary-400 font-bold">18ms</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
            <span className="text-xs text-muted-foreground">
              In-browser JS, TS &amp; Pyodide Python execution
            </span>
            <Link
              href="/practice"
              className="group/link inline-flex items-center gap-1.5 text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
            >
              <span>Open Practice Arena</span>
              <ArrowRight className="size-3.5 transition-transform group-hover/link:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* CARD 2: ATS Resume Suite (5 cols) */}
        <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-b from-card via-card to-primary-500/[0.03] p-6 lg:col-span-5 lg:p-8 shadow-card transition-all duration-300 hover:border-primary-500/40 hover:shadow-pop">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-500/25 bg-primary-500/10 px-3 py-1 text-xs font-semibold text-primary-700 dark:text-primary-300">
                <FileText className="size-3.5" />
                Career Suite · Guest Mode
              </span>
              <span className="rounded-full bg-primary-500/15 border border-primary-500/30 px-2.5 py-0.5 text-[10px] font-bold text-primary-700 dark:text-primary-300">
                No Sign-in Required
              </span>
            </div>

            <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              ATS Resume Builder &amp; Scorer
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              Score resumes 0–100 with a 6-pillar deterministic rubric, compare against real Job
              Descriptions, and export A4 PDFs from 20+ templates.
            </p>

            <div className="mt-6 rounded-2xl border border-border/80 bg-muted/40 p-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-border/70 pb-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Target Position
                  </span>
                  <p className="text-xs font-bold text-foreground">Senior Full-Stack Engineer</p>
                </div>
                <div className="flex items-baseline gap-1 rounded-xl bg-primary-500/15 border border-primary-500/30 px-3 py-1 text-primary-600 dark:text-primary-400">
                  <span className="text-2xl font-black">94</span>
                  <span className="text-xs font-bold">/100</span>
                </div>
              </div>

              <div className="mt-3.5 space-y-2 text-xs">
                {[
                  { label: "ATS Formatting & Parseability", val: "100%", w: "w-full" },
                  { label: "Quantified Work Impact", val: "92%", w: "w-[92%]" },
                  { label: "Job Keyword Match", val: "89%", w: "w-[89%]" },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between text-[11px] font-medium text-foreground">
                      <span>{row.label}</span>
                      <span className="font-mono font-bold text-primary-600 dark:text-primary-400">
                        {row.val}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-muted overflow-hidden">
                      <div className={cn("h-full rounded-full bg-primary-500", row.w)} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
            <Link
              href="/resume-analyzer"
              className="text-xs font-bold text-muted-foreground hover:text-foreground transition-colors"
            >
              Score Your Resume
            </Link>
            <Link
              href="/resume-builder"
              className="group/link inline-flex items-center gap-1.5 text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
            >
              <span>Open Visual Builder</span>
              <ArrowRight className="size-3.5 transition-transform group-hover/link:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* CARD 3: 10-Language Compiler (4 cols) */}
        <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-card p-6 lg:col-span-4 shadow-card transition-all duration-300 hover:border-primary-500/40 hover:shadow-pop">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-500/25 bg-primary-500/10 px-3 py-1 text-xs font-semibold text-primary-700 dark:text-primary-300">
                <Terminal className="size-3.5" />
                In-Browser REPL
              </span>
              <span className="font-mono text-xs text-muted-foreground font-semibold">10 Runtimes</span>
            </div>

            <h3 className="mt-4 text-xl font-bold tracking-tight text-foreground group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              10-Language Online Compiler
            </h3>
            <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
              Python via Pyodide WASM, client SQLite WASM tables, Web Worker JS/TS, Go, Java, and
              live HTML/CSS/Tailwind/React previews.
            </p>

            <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-950 p-3.5 text-xs text-slate-300 font-mono shadow-inner">
              <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[10px]">
                <span className="rounded-md bg-white/15 px-2 py-0.5 text-white font-bold">
                  Python 3.12 (WASM)
                </span>
                <span className="text-primary-400 font-bold">READY</span>
              </div>
              <div className="pt-2.5 text-[11px] leading-relaxed space-y-1">
                <p className="text-slate-400">&gt; import pyodide, sqlite3</p>
                <p className="text-primary-300 font-bold">&gt;&gt; CPython WASM initialized · 0ms</p>
              </div>
            </div>
          </div>

          <div className="mt-5 border-t border-border/70 pt-3">
            <Link
              href="/playground"
              className="group/link inline-flex w-full items-center justify-between text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
            >
              <span>Open Online Compiler</span>
              <ArrowRight className="size-3.5 transition-transform group-hover/link:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* CARD 4: Tech Certification Exams (4 cols) */}
        <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-card p-6 lg:col-span-4 shadow-card transition-all duration-300 hover:border-primary-500/40 hover:shadow-pop">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-500/25 bg-primary-500/10 px-3 py-1 text-xs font-semibold text-primary-700 dark:text-primary-300">
                <Timer className="size-3.5" />
                9 Tech Banks
              </span>
              <span className="font-mono text-xs text-muted-foreground font-semibold">1,195 MCQs</span>
            </div>

            <h3 className="mt-4 text-xl font-bold tracking-tight text-foreground group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              Technology Certification Exams
            </h3>
            <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
              Sit timed papers for React, Next.js, TypeScript, Python, SQL, and DevOps to earn
              verifiable digital scorecards.
            </p>

            <div className="mt-4 rounded-2xl border border-border/80 bg-muted/40 p-3.5 text-xs shadow-sm">
              <div className="flex items-center justify-between border-b border-border/70 pb-2">
                <span className="font-bold text-foreground">React &amp; Next.js Exam</span>
                <span className="rounded-full bg-primary-500/15 border border-primary-500/30 px-2 py-0.5 text-[10px] font-bold text-primary-700 dark:text-primary-300">
                  PASSED
                </span>
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px]">
                <span className="text-muted-foreground">Scorecard Result:</span>
                <span className="font-mono font-bold text-foreground">96% (Top 4%)</span>
              </div>
            </div>
          </div>

          <div className="mt-5 border-t border-border/70 pt-3">
            <Link
              href="/exams"
              className="group/link inline-flex w-full items-center justify-between text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
            >
              <span>Take Certification Exam</span>
              <ArrowRight className="size-3.5 transition-transform group-hover/link:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* CARD 5: Jobs & Competitions (4 cols) */}
        <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-card p-6 lg:col-span-4 shadow-card transition-all duration-300 hover:border-primary-500/40 hover:shadow-pop">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-500/25 bg-primary-500/10 px-3 py-1 text-xs font-semibold text-primary-700 dark:text-primary-300">
                <Trophy className="size-3.5" />
                Contests &amp; Jobs
              </span>
              <span className="flex items-center gap-1 font-mono text-[11px] text-primary-600 dark:text-primary-400 font-bold">
                <Flame className="size-3" />
                Live Ranks
              </span>
            </div>

            <h3 className="mt-4 text-xl font-bold tracking-tight text-foreground group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              Coding Contests &amp; Tech Jobs
            </h3>
            <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
              Compete in timed hackathons with live leaderboards and apply directly to verified
              engineering roles with transparent salaries.
            </p>

            <div className="mt-4 rounded-2xl border border-border/80 bg-muted/40 p-3 text-xs space-y-1.5">
              {[
                { medal: "🥇", name: "Ayesha R.", score: "980 pts" },
                { medal: "🥈", name: "Tanvir H.", score: "980 pts" },
              ].map((entry) => (
                <div
                  key={entry.name}
                  className="flex items-center justify-between rounded-xl bg-card px-3 py-2 border border-border/60 text-[11px]"
                >
                  <span className="font-bold text-foreground">
                    {entry.medal} {entry.name}
                  </span>
                  <span className="font-mono font-bold text-primary-600 dark:text-primary-400">
                    {entry.score}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3">
            <Link
              href="/competitions"
              className="text-xs font-bold text-muted-foreground hover:text-foreground"
            >
              Competitions
            </Link>
            <Link
              href="/jobs"
              className="group/link inline-flex items-center gap-1.5 text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
            >
              <span>Browse Jobs</span>
              <ArrowRight className="size-3.5 transition-transform group-hover/link:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* Detailed B2C Feature Modules Breakdown */}
      <div id="modules" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-4">
          <div>
            <span className="section-eyebrow">Complete B2C Feature Details</span>
            <h3 className="mt-1.5 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              Every Tool Included for Individual Developers
            </h3>
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            {B2C_MODULES.length} B2C Modules Available Free
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {B2C_MODULES.map((mod) => {
            const Icon = ICON_MAP[mod.icon] ?? Code2;
            return (
              <div
                key={mod.id}
                className="group flex flex-col justify-between rounded-3xl border border-border/80 bg-card p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-500/40 hover:shadow-pop"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400">
                        <Icon className="size-5" />
                      </span>
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          Feature {mod.number}
                        </span>
                        <div className="mt-0.5">
                          <Badge tone="indigo" size="sm">
                            {mod.categoryLabel}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <span className="rounded-lg border border-border/70 bg-muted/60 px-2 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground">
                      {mod.techTag}
                    </span>
                  </div>

                  <h4 className="mt-4 text-lg font-bold tracking-tight text-foreground group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {mod.title}
                  </h4>

                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {mod.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-border/60 pt-3.5">
                    {mod.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs text-muted-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-primary-500" />
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-border/70 pt-3.5">
                  <code className="rounded bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {mod.routeHint}
                  </code>
                  <Link
                    href={mod.href}
                    className="group/link inline-flex items-center gap-1 text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
                  >
                    <span>{mod.ctaLabel}</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover/link:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default B2CFeatureDetails;
