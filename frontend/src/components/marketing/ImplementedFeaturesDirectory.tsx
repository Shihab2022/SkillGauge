"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Code2,
  Cpu,
  CreditCard,
  Database,
  FileText,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
  Video,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import {
  IMPLEMENTED_FEATURE_MODULES,
  type FeatureModuleCategory,
} from "@/lib/marketing";
import { cn } from "@/lib/utils";

type FilterValue = "all" | FeatureModuleCategory;

const ICON_MAP: Record<string, React.ElementType> = {
  Code2,
  Terminal,
  Award,
  FileText,
  Trophy,
  Briefcase,
  ClipboardList,
  Video,
  BarChart3,
  ShieldCheck,
  CreditCard,
  Lock,
};

const ARCHITECTURE_PILLARS = [
  {
    label: "Client & WASM Runtime",
    detail: "Next.js 14 App Router, Monaco Editor, Web Workers, Pyodide Python & SQLite WASM",
    icon: Cpu,
  },
  {
    label: "API & Data Engine",
    detail: "Express 5 REST API (/api/v1), TypeScript, Zod validation, Prisma 7, PostgreSQL & Redis",
    icon: Database,
  },
  {
    label: "Proctoring & Sandboxes",
    detail: "Server clock, tab/focus/clipboard telemetry, Webcam AI Proctor HUD & Judge0/Go sandboxes",
    icon: ShieldCheck,
  },
  {
    label: "Identity, Billing & Audit",
    detail: "4-role RBAC, dual-JWT rotation, friendly join codes, SSLCommerz ledger & AuditLog",
    icon: Layers,
  },
];

export function ImplementedFeaturesDirectory() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const counts = {
    all: IMPLEMENTED_FEATURE_MODULES.length,
    b2c: IMPLEMENTED_FEATURE_MODULES.filter((m) => m.category === "b2c").length,
    b2b: IMPLEMENTED_FEATURE_MODULES.filter((m) => m.category === "b2b").length,
    platform: IMPLEMENTED_FEATURE_MODULES.filter((m) => m.category === "platform").length,
  };

  const tabs: { value: FilterValue; label: string; count: number }[] = [
    { value: "all", label: "All Implemented Modules", count: counts.all },
    { value: "b2c", label: "Developers & Candidates (B2C)", count: counts.b2c },
    { value: "b2b", label: "Recruiters & Hiring (B2B)", count: counts.b2b },
    { value: "platform", label: "Security, Billing & Admin", count: counts.platform },
  ];

  const visibleModules =
    filter === "all"
      ? IMPLEMENTED_FEATURE_MODULES
      : IMPLEMENTED_FEATURE_MODULES.filter((m) => m.category === filter);

  return (
    <div className="space-y-8">
      {/* Architecture Stack Summary */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ARCHITECTURE_PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.label}
              className="rounded-2xl border border-border/80 bg-card/80 p-4 shadow-sm"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400">
                  <Icon className="size-4" />
                </span>
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  {pillar.label}
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {pillar.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter implemented features"
          className="flex flex-wrap items-center gap-2"
        >
          {tabs.map((tab) => {
            const active = filter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.value)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all",
                  active
                    ? "border-primary-600 bg-primary-600 text-white shadow-sm"
                    : "border-border bg-card text-muted-foreground hover:border-primary-500/40 hover:text-foreground",
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.2 font-mono text-[10px]",
                    active
                      ? "bg-white/20 text-white"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
          <Sparkles className="size-3.5 text-emerald-500" />
          Showing {visibleModules.length} of {IMPLEMENTED_FEATURE_MODULES.length} live modules
        </span>
      </div>

      {/* Modules Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleModules.map((mod) => {
          const Icon = ICON_MAP[mod.icon] ?? Code2;
          return (
            <div
              key={mod.id}
              className="group flex flex-col justify-between rounded-3xl border border-border/80 bg-card p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-500/40 hover:shadow-pop"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400 transition-colors group-hover:bg-primary-500/20">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        Module {mod.number}
                      </span>
                      <div className="mt-0.5">
                        <Badge tone={mod.tone} size="sm">
                          {mod.categoryLabel}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <span className="rounded-lg border border-border/70 bg-muted/60 px-2 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground">
                    {mod.techTag}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold tracking-tight text-foreground group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {mod.title}
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {mod.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-border/60 pt-3.5">
                  {mod.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-xs text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-emerald-500" />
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
  );
}

export default ImplementedFeaturesDirectory;
