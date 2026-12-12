"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  DollarSign,
  FileText,
  ListPlus,
  ScanSearch,
  Timer,
} from "lucide-react";
import { CodePreviewPanel } from "@/components/marketing/CodePreviewPanel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { JobDescriptionRenderer } from "@/components/jobs/JobDescriptionRenderer";
import { cn } from "@/lib/utils";

type B2CTab = "code" | "resume" | "exams" | "jobs";

const TABS: {
  id: B2CTab;
  label: string;
  shortLabel: string;
  icon: React.ElementType;
  badge?: string;
}[] = [
  { id: "code", label: "Code Sandbox", shortLabel: "Code", icon: Code2 },
  { id: "resume", label: "ATS Resume", shortLabel: "Resume", icon: FileText, badge: "0-100" },
  { id: "exams", label: "Tech Exams", shortLabel: "Exams", icon: Award },
  { id: "jobs", label: "Tech Jobs", shortLabel: "Jobs", icon: Briefcase },
];

export function B2CHeroShowcase() {
  const [activeTab, setActiveTab] = useState<B2CTab>("code");
  const [jobInnerTab, setJobInnerTab] = useState<"desc" | "fields">("desc");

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
            SkillGauge Developer Workspace
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 text-[11px] font-mono text-primary-600 dark:text-primary-400 font-semibold">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-primary-500" />
          </span>
          <span>Free B2C</span>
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

      {/* Tab 1: Code Sandbox */}
      {activeTab === "code" && (
        <div className="animate-fade-in p-2.5 sm:p-3.5">
          <CodePreviewPanel compact />
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-muted-foreground">
            <span>Run 10 languages directly in your browser</span>
            <Link
              href="/playground"
              className="inline-flex items-center gap-1 font-semibold text-primary-600 hover:underline dark:text-primary-400"
            >
              Open Compiler
              <ArrowRight className="size-3" />
            </Link>
          </div>
        </div>
      )}

      {/* Tab 2: ATS Resume */}
      {activeTab === "resume" && (
        <div className="animate-fade-in p-3 sm:p-4 space-y-3">
          <div className="rounded-xl border border-border bg-muted/30 p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
              <div className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                  ATS Score Check
                </span>
                <h4 className="text-sm font-bold text-foreground truncate">
                  Full-Stack Engineer Resume
                </h4>
              </div>
              <div className="flex items-baseline gap-1 rounded-xl bg-primary-500/10 px-3 py-1 text-primary-600 dark:text-primary-400 border border-primary-500/20 shrink-0">
                <span className="text-xl sm:text-2xl font-black">94</span>
                <span className="text-xs font-semibold">/100</span>
              </div>
            </div>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 text-xs">
              {[
                { label: "ATS Layout", pct: "100%", width: "w-full" },
                { label: "Work Impact", pct: "92%", width: "w-[92%]" },
                { label: "Job Keyword Match", pct: "88%", width: "w-[88%]" },
                { label: "Skills Coverage", pct: "95%", width: "w-[95%]" },
              ].map((bar) => (
                <div key={bar.label}>
                  <div className="flex justify-between text-[11px] font-medium text-foreground">
                    <span>{bar.label}</span>
                    <span className="text-primary-600 dark:text-primary-400 font-bold">{bar.pct}</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-muted overflow-hidden">
                    <div className={cn("h-full rounded-full bg-primary-500", bar.width)} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3.5 rounded-lg bg-card p-2.5 sm:p-3 border border-border">
              <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">
                Keyword Match
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {["TypeScript", "React", "Node.js", "PostgreSQL"].map((kw) => (
                  <Badge key={kw} tone="indigo" size="sm">
                    ✓ {kw}
                  </Badge>
                ))}
                <Badge tone="slate" size="sm">
                  + Add: Redis
                </Badge>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <span className="text-xs text-muted-foreground">
              Free Guest Mode · No sign-up needed
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <Button asChild variant="outline" size="sm">
                <Link href="/resume-analyzer">
                  <ScanSearch className="size-3.5" />
                  Score Resume
                </Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/resume-builder">
                  Build Resume
                  <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Certification Exams */}
      {activeTab === "exams" && (
        <div className="animate-fade-in p-3 sm:p-4 space-y-3">
          <div className="rounded-xl border border-border bg-muted/30 p-3.5 sm:p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                  Verified Tech Scorecard
                </span>
                <h4 className="text-sm font-bold text-foreground">
                  React &amp; Next.js Certification
                </h4>
              </div>
              <Badge tone="indigo" size="sm">
                PASSED · 96%
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-lg border border-border bg-card p-2.5">
                <div className="font-mono text-base font-bold text-foreground">48/50</div>
                <div className="text-[11px] text-muted-foreground">Correct MCQs</div>
              </div>
              <div className="rounded-lg border border-border bg-card p-2.5">
                <div className="font-mono text-base font-bold text-primary-600 dark:text-primary-400">
                  Top 4%
                </div>
                <div className="text-[11px] text-muted-foreground">Percentile</div>
              </div>
              <div className="rounded-lg border border-border bg-card p-2.5">
                <div className="font-mono text-base font-bold text-foreground">24m</div>
                <div className="text-[11px] text-muted-foreground">Completion</div>
              </div>
            </div>

            <div className="space-y-1.5 rounded-lg border border-border bg-card p-3 text-xs">
              <div className="flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <CheckCircle2 className="size-3.5 text-primary-500" />
                  9 Technology Exam Banks (1,195 MCQs)
                </span>
                <span className="font-mono text-foreground font-semibold">Auto-graded</span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <Timer className="size-3.5 text-primary-500" />
                  Randomized Question &amp; Option Order
                </span>
                <span className="font-mono text-foreground font-semibold">Timed</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <span className="text-xs text-muted-foreground">
              Prove your stack proficiency across 9 tracks
            </span>
            <Button asChild size="sm">
              <Link href="/exams">
                Take an Exam
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      )}

      {/* Tab 4: Tech Jobs */}
      {activeTab === "jobs" && (
        <div className="animate-fade-in p-3 sm:p-4 space-y-3">
          <div className="rounded-xl border border-border bg-muted/30 p-3 sm:p-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/80 pb-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                  <span className="font-semibold text-primary-600 dark:text-primary-400">
                    SkillGauge Core
                  </span>
                  <span>•</span>
                  <span>Remote</span>
                </div>
                <h4 className="text-sm sm:text-base font-bold text-foreground mt-0.5 truncate">
                  Senior Full-Stack Engineer
                </h4>
              </div>
              <span className="inline-flex self-start sm:self-center items-center gap-1 rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
                <DollarSign className="size-3" />
                $140k – $185k
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-2.5 pb-2">
              <button
                type="button"
                onClick={() => setJobInnerTab("desc")}
                className={cn(
                  "px-2.5 py-1 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5",
                  jobInnerTab === "desc"
                    ? "bg-primary-600 text-white shadow-xs"
                    : "text-muted-foreground hover:bg-card hover:text-foreground",
                )}
              >
                <FileText className="size-3" />
                <span>Description</span>
              </button>
              <button
                type="button"
                onClick={() => setJobInnerTab("fields")}
                className={cn(
                  "px-2.5 py-1 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5",
                  jobInnerTab === "fields"
                    ? "bg-primary-600 text-white shadow-xs"
                    : "text-muted-foreground hover:bg-card hover:text-foreground",
                )}
              >
                <ListPlus className="size-3" />
                <span>Application Form</span>
              </button>
            </div>

            {jobInnerTab === "desc" ? (
              <div className="rounded-lg border border-border/80 bg-background p-3 text-xs max-h-[180px] overflow-y-auto thin-scrollbar">
                <JobDescriptionRenderer
                  content={`## About the Role
Build scalable developer tools and real-time coding sandboxes.

## Requirements
- **3+ years** with TypeScript, React & Node.js
- Strong PostgreSQL & API design skills`}
                />
              </div>
            ) : (
              <div className="rounded-lg border border-border/80 bg-background p-3 text-xs space-y-2">
                <div className="p-2 rounded border border-border/80 bg-muted/20 flex flex-wrap items-center justify-between gap-1 text-[11px]">
                  <span className="font-medium text-foreground">Notice Period</span>
                  <span className="text-muted-foreground">Immediate / 30 days</span>
                </div>
                <div className="p-2 rounded border border-border/80 bg-muted/20 flex flex-wrap items-center justify-between gap-1 text-[11px]">
                  <span className="font-medium text-foreground">Expected Salary</span>
                  <span className="text-muted-foreground">USD / year</span>
                </div>
                <div className="p-2 rounded border border-border/80 bg-muted/20 flex flex-wrap items-center justify-between gap-1 text-[11px]">
                  <span className="font-medium text-foreground">Work Authorization</span>
                  <span className="text-emerald-600 font-semibold">Yes / No</span>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <span className="text-xs text-muted-foreground">
              Transparent pay &amp; quick apply
            </span>
            <Button asChild size="sm">
              <Link href="/jobs">
                Browse Jobs
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default B2CHeroShowcase;
