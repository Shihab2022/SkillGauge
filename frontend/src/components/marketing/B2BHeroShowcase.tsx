"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ClipboardList,
  Lock,
  Mic,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useCurrentUser } from "@/store/auth";

type B2BTab = "interview" | "assessment" | "pipeline" | "proctor";

const TABS: {
  id: B2BTab;
  label: string;
  shortLabel: string;
  icon: React.ElementType;
  badge?: string;
}[] = [
  { id: "interview", label: "AI Video Interview", shortLabel: "AI Video", icon: Video, badge: "Live" },
  { id: "assessment", label: "Assessments", shortLabel: "Tests", icon: ClipboardList },
  { id: "pipeline", label: "Hiring Pipeline", shortLabel: "Pipeline", icon: Users },
  { id: "proctor", label: "Anti-Cheat", shortLabel: "Proctor", icon: ShieldCheck },
];

export function B2BHeroShowcase() {
  const [activeTab, setActiveTab] = useState<B2BTab>("interview");
  const user = useCurrentUser();
  const teamCtaHref = user ? "/recruiter/assessments" : "/register/company";
  const interviewCtaHref = user ? "/recruiter/interviews" : "/register/company";
  const pipelineCtaHref = user ? "/recruiter/candidates" : "/register/company";

  return (
    <div className="relative mx-auto w-full min-w-0 max-w-2xl overflow-hidden rounded-2xl sm:rounded-3xl border border-border/80 bg-card/95 shadow-pop backdrop-blur-xl">
      {/* Window Chrome Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-border/70 bg-muted/60 px-3 sm:px-4 py-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden>
            <span className="size-2.5 rounded-full bg-rose-500/80" />
            <span className="size-2.5 rounded-full bg-amber-500/80" />
            <span className="size-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="truncate text-[11px] font-mono text-muted-foreground">
            SkillGauge Hiring Command Center
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 text-[11px] font-mono text-primary-600 dark:text-primary-400 font-semibold">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-primary-500" />
          </span>
          <span>B2B Suite</span>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="border-b border-border/60 bg-muted/40 p-2 sm:px-3">
        <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:items-center">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "inline-flex items-center justify-center sm:justify-start gap-1.5 rounded-lg px-2.5 sm:px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all",
                  isActive
                    ? "bg-primary-600 text-white shadow-sm"
                    : "text-muted-foreground hover:bg-card hover:text-foreground",
                )}
              >
                <Icon className="size-3.5 shrink-0" />
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
                {tab.badge && (
                  <span
                    className={cn(
                      "rounded px-1 py-0.2 text-[10px] font-bold hidden md:inline",
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-primary-500/15 text-primary-600 dark:text-primary-400",
                    )}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab 1: AI Video Interview */}
      {activeTab === "interview" && (
        <div className="animate-fade-in p-3 sm:p-4 space-y-3">
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-3 sm:p-4 text-white">
            <div className="flex items-center justify-between gap-2 text-xs border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <span className="flex shrink-0 items-center gap-1.5 text-rose-400 font-mono font-medium">
                  <span className="size-2 rounded-full bg-rose-500 animate-ping" />
                  REC 03:45
                </span>
                <span className="text-slate-500 shrink-0">|</span>
                <span className="text-slate-300 font-medium truncate">
                  Q2: Explain Redis &amp; SQL caching
                </span>
              </div>
              <Badge tone="indigo" size="sm" className="shrink-0">
                AI Proctored
              </Badge>
            </div>

            <div className="relative my-3 flex flex-col items-center justify-center rounded-lg bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800/80 px-3 py-6">
              <div className="mb-3 sm:mb-0 sm:absolute sm:top-2.5 sm:left-2.5 flex items-center gap-1.5 rounded-md bg-black/60 px-2 py-1 text-[10px] font-mono text-emerald-400">
                <Camera className="size-3 text-emerald-400" />
                <span>HD Cam · Active</span>
              </div>

              <div className="relative flex flex-col items-center justify-center px-5 py-3.5 border border-emerald-400/60 rounded-2xl bg-emerald-500/5">
                <div className="relative size-12 rounded-full bg-slate-800 border-2 border-emerald-400/60 flex items-center justify-center text-slate-200">
                  <span className="font-bold text-sm">AC</span>
                  <span className="absolute -bottom-1 -right-1 size-3 rounded-full bg-emerald-500 border-2 border-slate-900" />
                </div>
                <span className="mt-2 text-[10px] font-mono font-bold text-emerald-400 text-center">
                  Alex Chen · Face Verified
                </span>
                <div className="mt-1 flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                  <Mic className="size-3 text-emerald-400" />
                  <span>1 Speaker Isolated</span>
                </div>
              </div>
            </div>

            <div className="mb-3 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-900/90 border border-white/5 px-3 py-2 text-[10px] font-mono text-slate-300">
              <span className="flex items-center gap-1 text-emerald-400">
                <CheckCircle2 className="size-3 shrink-0" />
                1 Face Verified
              </span>
              <span className="flex items-center gap-1 text-emerald-400">
                <ShieldCheck className="size-3 shrink-0" />
                No Phone
              </span>
              <span className="text-slate-400">Snapshots: Clean</span>
              <span className="text-slate-400">Tab Focus: 100%</span>
            </div>

            <div className="rounded-lg border border-primary-500/30 bg-primary-950/40 p-2.5 sm:p-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5 text-primary-300 font-semibold">
                  <Sparkles className="size-3.5 text-primary-400 shrink-0" />
                  <span>AI Verdict: Strong Hire (94/100)</span>
                </div>
                <span className="text-[11px] text-slate-400">Rubric Graded</span>
              </div>
              <p className="mt-1 text-slate-300 text-[11px] leading-relaxed">
                Clear explanation of cache-aside vs write-through strategies and failover handling.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <span className="text-xs text-muted-foreground">
              Async video screening with automated rubrics
            </span>
            <Button asChild size="sm">
              <Link href={interviewCtaHref}>
                {user ? "Open AI Interviews" : "Start Hiring Free"}
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      )}

      {/* Tab 2: Multi-Format Assessment Builder */}
      {activeTab === "assessment" && (
        <div className="animate-fade-in p-3 sm:p-4 space-y-3">
          <div className="rounded-xl border border-border bg-muted/30 p-3.5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                  Multi-Format Assessment
                </span>
                <h4 className="text-sm font-bold text-foreground">
                  Senior Backend Hiring Battery
                </h4>
              </div>
              <Badge tone="indigo" size="sm">
                INVITATION_ONLY
              </Badge>
            </div>

            <div className="space-y-2 text-xs">
              {[
                {
                  type: "CODING",
                  title: "Rate Limiter Sliding Window",
                  meta: "Hidden tests · 40 pts",
                  tone: "indigo" as const,
                },
                {
                  type: "MCQ",
                  title: "15 Randomized PostgreSQL & Redis MCQs",
                  meta: "Auto-graded · 30 pts",
                  tone: "indigo" as const,
                },
                {
                  type: "WRITTEN",
                  title: "Zero-Downtime Schema Migration Plan",
                  meta: "Manual review queue · 30 pts",
                  tone: "indigo" as const,
                },
              ].map((task) => (
                <div
                  key={task.title}
                  className="flex items-center justify-between gap-2 rounded-lg border border-border bg-card p-2.5"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Badge tone={task.tone} size="sm">
                      {task.type}
                    </Badge>
                    <span className="truncate font-semibold text-foreground">{task.title}</span>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                    {task.meta}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/70 bg-card px-3 py-2 text-[11px] text-muted-foreground">
              <span>Lifecycle: Draft → Published → Active → Closed</span>
              <span className="font-mono font-semibold text-primary-600 dark:text-primary-400">
                Pass Mark: 70%
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <span className="text-xs text-muted-foreground">
              Mix Coding, MCQ &amp; Written evaluations in one test
            </span>
            <Button asChild size="sm">
              <Link href={teamCtaHref}>
                {user ? "Manage Assessments" : "Build Assessment"}
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      )}

      {/* Tab 3: Hiring Pipeline */}
      {activeTab === "pipeline" && (
        <div className="animate-fade-in p-3 sm:p-4 space-y-3">
          <div className="rounded-xl border border-border bg-muted/30 p-3.5 space-y-3">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                  Candidate Funnel
                </span>
                <h4 className="text-sm font-bold text-foreground">
                  Q4 Platform Engineering Cohort
                </h4>
              </div>
              <span className="rounded-md bg-primary-500/15 px-2 py-0.5 text-[11px] font-mono font-bold text-primary-600 dark:text-primary-400">
                CSV Ready
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center font-mono text-[11px]">
              {[
                { label: "Invited", count: "48", style: "bg-card text-foreground" },
                { label: "Completed", count: "31", style: "bg-card text-foreground" },
                { label: "Shortlisted", count: "9", style: "bg-primary-500/10 text-primary-600 dark:text-primary-400 border-primary-500/30" },
                { label: "Hired", count: "3", style: "bg-primary-500/20 text-primary-700 dark:text-primary-300 border-primary-500/40" },
              ].map((stage) => (
                <div
                  key={stage.label}
                  className={cn("rounded-xl border border-border p-2.5", stage.style)}
                >
                  <div className="text-base font-bold">{stage.count}</div>
                  <div className="text-[10px] opacity-80">{stage.label}</div>
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              {[
                { name: "Ayesha Rahman", score: "96%", stage: "SHORTLISTED", risk: "LOW" },
                { name: "Tanvir Hasan", score: "91%", stage: "INTERVIEW", risk: "LOW" },
              ].map((cand) => (
                <div
                  key={cand.name}
                  className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-xs"
                >
                  <div>
                    <span className="font-bold text-foreground">{cand.name}</span>
                    <span className="ml-2 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                      {cand.score}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Badge tone="green" size="sm">
                      Risk: {cand.risk}
                    </Badge>
                    <Badge tone="indigo" size="sm">
                      {cand.stage}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <span className="text-xs text-muted-foreground">
              Collaborative team notes &amp; instant CSV exports
            </span>
            <Button asChild size="sm">
              <Link href={pipelineCtaHref}>
                {user ? "Open Candidates" : "Create Team Workspace"}
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      )}

      {/* Tab 4: Anti-Cheat Telemetry */}
      {activeTab === "proctor" && (
        <div className="animate-fade-in p-3 sm:p-4 space-y-3">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-3.5 text-white space-y-2.5 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="flex items-center gap-1.5 font-bold text-emerald-400">
                <Lock className="size-3.5" />
                Integrity Audit Log · Attempt #842
              </span>
              <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                RISK: LOW
              </span>
            </div>

            <div className="space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between rounded bg-slate-900 px-2.5 py-1.5">
                <span className="text-slate-300">Server-Authoritative Clock</span>
                <span className="text-emerald-400 font-bold">0ms Drift</span>
              </div>
              <div className="flex items-center justify-between rounded bg-slate-900 px-2.5 py-1.5">
                <span className="text-slate-300">Tab Switch / Window Blur</span>
                <span className="text-emerald-400 font-bold">0 Events</span>
              </div>
              <div className="flex items-center justify-between rounded bg-slate-900 px-2.5 py-1.5">
                <span className="text-slate-300">Concurrent IP / Session Lock</span>
                <span className="text-emerald-400 font-bold">Single Verified</span>
              </div>
              <div className="flex items-center justify-between rounded bg-slate-900 px-2.5 py-1.5">
                <span className="flex items-center gap-1 text-slate-300">
                  <ShieldAlert className="size-3 text-amber-400" />
                  Copy / Paste Telemetry
                </span>
                <span className="text-slate-400">Logged &amp; Flagged</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <span className="text-xs text-muted-foreground">
              Tamper-proof timers + immutable AuditLog
            </span>
            <Button asChild size="sm">
              <Link href="#proctoring">
                Explore Proctoring
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default B2BHeroShowcase;
