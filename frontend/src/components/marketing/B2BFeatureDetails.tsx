"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Camera,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  Lock,
  Mic,
  ShieldCheck,
  Trophy,
  User,
  Users,
  Video,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { IMPLEMENTED_FEATURE_MODULES } from "@/lib/marketing";
import { useCurrentUser } from "@/store/auth";

const B2B_MODULE_IDS = new Set([
  "ashby-jobs",
  "assessment-engine",
  "ai-video-interviews",
  "recruiter-pipeline",
  "anti-cheat-telemetry",
  "auth-teams-billing",
]);

const B2B_MODULES = IMPLEMENTED_FEATURE_MODULES.filter((m) => B2B_MODULE_IDS.has(m.id));

const ICON_MAP: Record<string, React.ElementType> = {
  Briefcase,
  ClipboardList,
  Video,
  BarChart3,
  ShieldCheck,
  CreditCard,
  Lock,
};

/**
 * Rich B2B Bento Showcase + Detailed B2B Module Directory.
 * Focused exclusively on companies, recruiters, hiring teams, and institutes.
 */
export function B2BFeatureDetails() {
  const user = useCurrentUser();
  const teamHref = user ? "/recruiter/assessments" : "/register/company";
  const interviewHref = user ? "/recruiter/interviews" : "/register/company";
  const pipelineHref = user ? "/recruiter/candidates" : "/register/company";
  const contestHref = user ? "/recruiter/competitions" : "/register/company";

  return (
    <div className="space-y-14">
      {/* Interactive Bento Micro-UI Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
        {/* CARD 1: Proctored AI Video Interviews (7 cols) */}
        <div className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-b from-card via-card to-primary-500/[0.03] p-5 sm:p-6 lg:col-span-7 lg:p-8 shadow-card transition-all duration-300 hover:border-primary-500/40 hover:shadow-pop">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-500/25 bg-primary-500/10 px-3 py-1 text-xs font-semibold text-primary-700 dark:text-primary-300">
                <Video className="size-3.5" />
                Asynchronous Screening · AI Telemetry
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary-600 dark:text-primary-400 border border-primary-500/20">
                <span className="size-1.5 rounded-full bg-primary-500 animate-ping" />
                Live Computer Vision
              </span>
            </div>

            <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              Proctored AI Video Interviews
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground max-w-xl">
              Screen technical candidates asynchronously without scheduling coordination. In-browser
              webcam sessions grade spoken engineering depth against structured rubrics while
              computer vision flags unauthorized phones, extra faces, and secondary voices.
            </p>

            {/* Micro-UI */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 p-3.5 sm:p-4 text-white shadow-2xl">
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3 text-xs">
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <span className="flex shrink-0 items-center gap-1.5 font-mono font-medium text-rose-400">
                    <span className="size-2 rounded-full bg-rose-500 animate-pulse" />
                    REC 04:12
                  </span>
                  <span className="text-slate-600">|</span>
                  <span className="font-medium text-slate-300 truncate">
                    Q2: &quot;Explain caching strategies with Redis &amp; PostgreSQL&quot;
                  </span>
                </div>
                <span className="hidden sm:inline-flex shrink-0 rounded-md bg-primary-500/20 px-2 py-0.5 text-[10px] font-mono font-bold text-primary-300 border border-primary-500/30">
                  PROCTOR ACTIVE
                </span>
              </div>

              <div className="relative my-3 flex w-full flex-col items-center justify-center rounded-xl bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border border-slate-800/80 overflow-hidden px-3 py-6">
                <div className="mb-3 sm:mb-0 sm:absolute sm:top-2.5 sm:left-2.5 flex items-center gap-1.5 rounded-md bg-black/70 px-2.5 py-1 text-[10px] font-mono text-emerald-400 border border-white/5">
                  <Camera className="size-3" />
                  <span>1080p HD · Evidence Snapshots</span>
                </div>

                <div className="relative flex flex-col items-center justify-center p-4 rounded-2xl border border-emerald-400/50 bg-emerald-500/5">
                  <div className="relative size-12 rounded-full bg-slate-800 border-2 border-emerald-400/60 flex items-center justify-center text-slate-300">
                    <User className="size-6 text-slate-300" />
                    <span className="absolute -bottom-1 -right-1 size-3.5 rounded-full bg-emerald-500 border-2 border-slate-900" />
                  </div>
                  <span className="mt-2 text-[11px] font-mono font-bold text-emerald-400">
                    [Alex Chen · Primary Face Verified]
                  </span>
                </div>
              </div>

              <div className="mb-3 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-900/95 border border-white/10 px-3 py-2 text-[10px] font-mono text-slate-300">
                <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                  <CheckCircle2 className="size-3 shrink-0" />1 Face Clean
                </span>
                <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                  <ShieldCheck className="size-3 shrink-0" />Phone: Clear
                </span>
                <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                  <Mic className="size-3 shrink-0" />Audio: 1 Speaker
                </span>
                <span className="text-slate-400">Screen: 100% Focus</span>
              </div>

              <div className="rounded-xl border border-primary-500/30 bg-primary-950/40 p-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-400 border border-emerald-500/30">
                    STRONG HIRE · 94/100
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">AI Rubric Evaluation</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
            <span className="text-xs text-muted-foreground">
              Zero third-party apps required · Automatic transcript &amp; snapshots
            </span>
            <Link
              href={interviewHref}
              className="group/link inline-flex items-center gap-1.5 text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
            >
              <span>Explore AI Video Interviews</span>
              <ArrowRight className="size-3.5 transition-transform group-hover/link:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* CARD 2: Multi-Format Assessments (5 cols) */}
        <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-b from-card via-card to-primary-500/[0.03] p-6 lg:col-span-5 lg:p-8 shadow-card transition-all duration-300 hover:border-primary-500/40 hover:shadow-pop">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-500/25 bg-primary-500/10 px-3 py-1 text-xs font-semibold text-primary-700 dark:text-primary-300">
                <ClipboardList className="size-3.5" />
                Assessment Engine
              </span>
              <span className="rounded-full bg-primary-500/15 border border-primary-500/30 px-2.5 py-0.5 text-[10px] font-bold text-primary-700 dark:text-primary-300">
                Hybrid Grading
              </span>
            </div>

            <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              Multi-Format Assessments
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              Combine Coding problems with hidden test cases, randomized MCQs, and subjective
              Written prompts—governed by Draft-to-Active lifecycles and 4 access policies.
            </p>

            <div className="mt-6 rounded-2xl border border-border/80 bg-muted/40 p-4 space-y-2.5 text-xs">
              {[
                { label: "Coding Problems", detail: "Visible + Hidden Suites", badge: "Auto-Graded" },
                { label: "MCQ Banks", detail: "Option & Question Shuffle", badge: "Randomized" },
                { label: "Written Prompts", detail: "Recruiter Review Queue", badge: "Hybrid" },
                { label: "Access Controls", detail: "Public, Invite & Access Code", badge: "4 Modes" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-xl border border-border/60 bg-card px-3 py-2.5"
                >
                  <div>
                    <div className="font-bold text-foreground">{item.label}</div>
                    <div className="text-[11px] text-muted-foreground">{item.detail}</div>
                  </div>
                  <span className="rounded-md bg-primary-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-primary-600 dark:text-primary-400">
                    {item.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
            <span className="text-xs text-muted-foreground">Best / Latest / First Score rules</span>
            <Link
              href={teamHref}
              className="group/link inline-flex items-center gap-1.5 text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
            >
              <span>Build Assessments</span>
              <ArrowRight className="size-3.5 transition-transform group-hover/link:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* CARD 3: Candidate Pipeline & CSV Reports (6 cols) */}
        <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-card p-6 lg:col-span-6 shadow-card transition-all duration-300 hover:border-primary-500/40 hover:shadow-pop">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-500/25 bg-primary-500/10 px-3 py-1 text-xs font-semibold text-primary-700 dark:text-primary-300">
                <Users className="size-3.5" />
                Recruiter &amp; Team Workspaces
              </span>
              <span className="font-mono text-xs text-muted-foreground font-semibold">ATS Kanban</span>
            </div>

            <h3 className="mt-4 text-xl font-bold tracking-tight text-foreground group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              Candidate Pipeline, Notes &amp; CSV Reports
            </h3>
            <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
              Send single-use email invites, track every stage from Invited to Hired, collaborate
              with shared or private team notes, and export detailed CSV scorecards.
            </p>

            <div className="mt-4 rounded-2xl border border-border/80 bg-muted/40 p-3.5 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[10px] font-mono">
                <div className="rounded-xl bg-card p-2 border border-border/60">
                  <span className="block text-sm font-bold text-foreground">48</span>
                  <span className="text-muted-foreground">Invited</span>
                </div>
                <div className="rounded-xl bg-card p-2 border border-border/60">
                  <span className="block text-sm font-bold text-foreground">31</span>
                  <span className="text-muted-foreground">Completed</span>
                </div>
                <div className="rounded-xl bg-primary-500/15 p-2 border border-primary-500/30 text-primary-600 dark:text-primary-400">
                  <span className="block text-sm font-bold">9</span>
                  <span className="font-bold">Shortlisted</span>
                </div>
                <div className="rounded-xl bg-primary-500/20 p-2 border border-primary-500/40 text-primary-700 dark:text-primary-300">
                  <span className="block text-sm font-bold">3</span>
                  <span className="font-bold">Hired</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 border-t border-border/70 pt-3">
            <Link
              href={pipelineHref}
              className="group/link inline-flex w-full items-center justify-between text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
            >
              <span>{user ? "Open Candidate Pipeline" : "Create Company Workspace"}</span>
              <ArrowRight className="size-3.5 transition-transform group-hover/link:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* CARD 4: Server-Authoritative Anti-Cheat & Contests (6 cols) */}
        <div
          id="proctoring"
          className="scroll-mt-24 group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-card p-6 lg:col-span-6 shadow-card transition-all duration-300 hover:border-primary-500/40 hover:shadow-pop"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-500/25 bg-primary-500/10 px-3 py-1 text-xs font-semibold text-primary-700 dark:text-primary-300">
                <ShieldCheck className="size-3.5" />
                5-Layer Proctoring &amp; Contests
              </span>
              <span className="font-mono text-[11px] text-primary-600 dark:text-primary-400 font-bold">
                0ms Clock Drift
              </span>
            </div>

            <h3 className="mt-4 text-xl font-bold tracking-tight text-foreground group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              Anti-Cheat Telemetry &amp; Campus Hackathons
            </h3>
            <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
              Protect every evaluation with server-enforced timers, tab/blur/fullscreen telemetry,
              multi-IP locks, and host live leaderboard coding competitions for cohorts.
            </p>

            <div className="mt-4 grid gap-2 sm:grid-cols-2 text-xs">
              <div className="rounded-xl border border-border/70 bg-muted/40 p-3">
                <div className="flex items-center gap-1.5 font-bold text-foreground">
                  <Lock className="size-3.5 text-primary-500" />
                  <span>Integrity Signals</span>
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Tab switch, window blur, copy/paste, webcam HUD &amp; auto-submit on expiry.
                </p>
              </div>
              <div className="rounded-xl border border-border/70 bg-muted/40 p-3">
                <div className="flex items-center gap-1.5 font-bold text-foreground">
                  <Trophy className="size-3.5 text-primary-500" />
                  <span>Live Contests</span>
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  University &amp; company coding tournaments with real-time tie-broken ranks.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 border-t border-border/70 pt-3">
            <Link
              href={contestHref}
              className="group/link inline-flex w-full items-center justify-between text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline"
            >
              <span>{user ? "Manage Competitions" : "Launch Team Contests"}</span>
              <ArrowRight className="size-3.5 transition-transform group-hover/link:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* Detailed B2B Feature Modules Breakdown */}
      <div id="modules" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-4">
          <div>
            <span className="section-eyebrow">Complete B2B Feature Details</span>
            <h3 className="mt-1.5 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              Enterprise Hiring, Proctoring &amp; Billing Modules
            </h3>
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            {B2B_MODULES.length} B2B &amp; Security Modules
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {B2B_MODULES.map((mod) => {
            const Icon = ICON_MAP[mod.icon] ?? ShieldCheck;
            const targetHref =
              !user && mod.href.startsWith("/recruiter") ? "/register/company" : mod.href;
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
                          Module {mod.number}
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
                    href={targetHref}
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

export default B2BFeatureDetails;
