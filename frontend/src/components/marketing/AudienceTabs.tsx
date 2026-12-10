"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ClipboardList,
  Code2,
  FileText,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
  UserRound,
  Users,
  Video,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { LANDING_AUDIENCES } from "@/lib/marketing";
import { cn } from "@/lib/utils";

const AUDIENCE_VISUALS: Record<
  string,
  {
    icon: React.ElementType;
    subtitle: string;
    image: string;
    imageAlt: string;
    accentBg: string;
    pillText: string;
    bulletIcons: React.ElementType[];
    highlights: string[];
  }
> = {
  candidates: {
    icon: UserRound,
    subtitle: "Free Forever",
    image: "/images/features/practice-arena.jpg",
    imageAlt: "Developer workspace running coding tests in SkillGauge",
    accentBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    pillText: "1,140+ Problems · 10 Runtimes · Free ATS Resume",
    bulletIcons: [Code2, Terminal, FileText, Award],
    highlights: ["Free for learners", "Zero local setup"],
  },
  companies: {
    icon: Building2,
    subtitle: "Hiring Teams",
    image: "/images/features/ai-interviews.jpg",
    imageAlt: "Engineer completing a proctored AI video interview",
    accentBg: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    pillText: "AI Interviews · Proctoring · Hiring Pipeline",
    bulletIcons: [Video, ShieldCheck, Users, ClipboardList],
    highlights: ["99.8% clock integrity", "Pay per candidate"],
  },
  institutes: {
    icon: GraduationCap,
    subtitle: "Campus & Cohorts",
    image: "/images/features/jobs-competitions.jpg",
    imageAlt: "Collaborative engineering workspace showing live contest leaderboard",
    accentBg: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    pillText: "Live Leaderboards · Cohort Exams · CSV Reports",
    bulletIcons: [Users, Trophy, ShieldCheck, FileText],
    highlights: ["Instant grading", "Live contest ranks"],
  },
};

export function AudienceTabs() {
  const [active, setActive] = useState(LANDING_AUDIENCES[0]!.id);
  const audience = LANDING_AUDIENCES.find((item) => item.id === active) ?? LANDING_AUDIENCES[0]!;
  const visual = AUDIENCE_VISUALS[audience.id] ?? AUDIENCE_VISUALS.candidates!;

  return (
    <div className="space-y-6">
      {/* Modern 3-Card Selector */}
      <div
        role="tablist"
        aria-label="Target Audience Switcher"
        className="grid gap-3 sm:grid-cols-3"
      >
        {LANDING_AUDIENCES.map((item) => {
          const meta = AUDIENCE_VISUALS[item.id] ?? AUDIENCE_VISUALS.candidates!;
          const Icon = meta.icon;
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setActive(item.id)}
              className={cn(
                "group flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all duration-200",
                selected
                  ? "border-primary-500/60 bg-card shadow-pop ring-1 ring-primary-500/20"
                  : "border-border/80 bg-card/70 hover:border-primary-500/30 hover:bg-card",
              )}
            >
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105",
                  selected
                    ? "bg-primary-600 text-white shadow-sm"
                    : meta.accentBg,
                )}
              >
                <Icon className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-bold text-foreground">
                    {item.label}
                  </span>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                      item.kind === "B2B"
                        ? "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
                        : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
                    )}
                  >
                    {item.kind}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  {meta.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Upgraded Split Showcase Card */}
      <div className="overflow-hidden rounded-3xl border border-border/80 bg-card shadow-pop">
        <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:p-10">
          {/* Left Copy & Icon Feature Grid */}
          <div className="min-w-0 animate-fade-in" key={audience.id}>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={audience.kind === "B2B" ? "indigo" : "green"} size="sm">
                {audience.kind}
              </Badge>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {visual.subtitle}
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              {audience.headline}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {audience.description}
            </p>

            {/* Icon Feature Cards */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {audience.bullets.map((bullet, idx) => {
                const BulletIcon = visual.bulletIcons[idx] ?? CheckCircle2;
                return (
                  <div
                    key={bullet}
                    className="flex items-start gap-3 rounded-2xl border border-border/70 bg-muted/30 p-3.5 transition-colors hover:border-primary-500/30"
                  >
                    <span
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-xl",
                        visual.accentBg,
                      )}
                    >
                      <BulletIcon className="size-4" />
                    </span>
                    <span className="text-xs font-medium leading-snug text-foreground">
                      {bullet}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="w-full sm:w-auto shadow-sm">
                <Link href={audience.cta.href}>
                  {audience.cta.label}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Visual Photo Card */}
          <div className="min-w-0">
            <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-muted shadow-card">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={visual.image}
                  alt={visual.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                {/* Top pill */}
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                  <Sparkles className="size-3 text-emerald-400" />
                  <span>{audience.label}</span>
                </div>

                {/* Bottom info overlay */}
                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-slate-950/80 p-3.5 text-white backdrop-blur-md">
                  <p className="text-xs font-semibold text-white">{visual.pillText}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {visual.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300"
                      >
                        <CheckCircle2 className="size-3 shrink-0" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AudienceTabs;
