import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  Coins,
  GraduationCap,
  ShieldCheck,
  Timer,
  Trophy,
  Users,
  Video,
} from "lucide-react";
import { B2BFinalCtas, B2BHeroCtas } from "@/components/marketing/AudienceCtaButtons";
import { B2BFeatureDetails } from "@/components/marketing/B2BFeatureDetails";
import { B2BHeroShowcase } from "@/components/marketing/B2BHeroShowcase";
import { FaqSection } from "@/components/marketing/FaqSection";
import { HomeRouteGuard } from "@/components/marketing/HomeRouteGuard";
import { PlatformWorkflow } from "@/components/marketing/PlatformWorkflow";
import { SectionHeading } from "@/components/marketing/SectionHeading";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { Badge } from "@/components/ui/Badge";
import { APP_NAME } from "@/lib/constants";
import { B2B_FAQ, B2B_STATS } from "@/lib/marketing";

export const metadata: Metadata = {
  title: `${APP_NAME} for Teams & Companies (B2B) — AI Video Interviews & Technical Assessments`,
  description:
    "Enterprise technical hiring suite: author coding, MCQ & written assessments, run proctored asynchronous AI video interviews, track candidate pipelines, and host hackathons.",
  openGraph: {
    title: `${APP_NAME} for Teams & Companies (B2B) — Hire Verified Engineering Talent`,
    description:
      "Multi-format assessments, 5-layer anti-cheat proctoring, AI video interviews, and full ATS hiring pipeline.",
    type: "website",
  },
};

const STAT_ICONS = [ClipboardList, ShieldCheck, Timer, Coins];

export default function B2BHomePage() {
  return (
    <HomeRouteGuard mode="b2b">
      <div className="flex min-h-screen flex-col bg-background selection:bg-primary-500/20">
        <SiteHeader />

        <main id="top" className="flex-1">
          {/* =========================================================================
              B2B HERO SECTION
              ========================================================================= */}
          <section className="relative overflow-hidden border-b border-border">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 grid-bg bg-grid opacity-30 mask-radial"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -top-40 left-1/2 h-[32rem] w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-primary-600/20 via-primary-500/15 to-primary-400/20 blur-3xl opacity-80"
            />

            <div className="container relative py-10 sm:py-14 lg:py-20">
              <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
                <div className="min-w-0 animate-fade-up">
                  <Link
                    href="#features"
                    className="group inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-primary-500/30 bg-primary-500/10 px-3 py-1.5 text-xs font-medium text-primary-700 dark:text-primary-300 shadow-sm backdrop-blur-md transition-all hover:border-primary-500/50 hover:bg-primary-500/15"
                  >
                    <span className="relative flex size-2 shrink-0">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-75" />
                      <span className="relative inline-flex size-2 rounded-full bg-primary-500" />
                    </span>
                    <span className="font-semibold text-foreground">B2B · Companies &amp; Institutes</span>
                    <span className="text-muted-foreground">·</span>
                    <span>Assessments, AI Interviews &amp; ATS</span>
                    <ArrowRight className="size-3 shrink-0 text-primary-600 dark:text-primary-400 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  <h1 className="mt-5 text-3xl font-extrabold leading-[1.1] tracking-tight text-balance sm:text-4xl md:text-5xl">
                    Screen engineers with AI precision &amp;{" "}
                    <span className="gradient-text">hire verified talent.</span>
                  </h1>

                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg">
                    Author coding, MCQ, and written assessments, run proctored asynchronous AI
                    video interviews, manage candidates from invite to hire, and export audit-ready
                    reports—with pay-per-candidate credits.
                  </p>

                  <B2BHeroCtas />

                  <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="size-4 shrink-0 text-primary-500" />
                      <span>Zero per-seat subscriptions</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="size-4 shrink-0 text-primary-500" />
                      <span>Server-authoritative anti-cheat</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="size-4 shrink-0 text-primary-500" />
                      <span>AI interview rubrics &amp; snapshots</span>
                    </li>
                  </ul>
                </div>

                <div className="relative min-w-0 w-full animate-fade-up animation-delay-200">
                  <B2BHeroShowcase />
                </div>
              </div>
            </div>

            {/* 4-Stat B2B Strip */}
            <div className="border-t border-border bg-muted/30">
              <div className="container grid grid-cols-2 gap-3 py-6 sm:gap-4 lg:grid-cols-4">
                {B2B_STATS.map((stat, idx) => {
                  const Icon = STAT_ICONS[idx] ?? ShieldCheck;
                  return (
                    <div
                      key={stat.label}
                      className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card/70 p-3.5 sm:p-4 backdrop-blur-sm"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400">
                        <Icon className="size-5" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-mono text-lg font-black tracking-tight text-foreground sm:text-2xl">
                          {stat.value}
                        </div>
                        <div className="truncate text-xs font-semibold text-foreground">
                          {stat.label}
                        </div>
                        <div className="hidden truncate text-[11px] text-muted-foreground sm:block">
                          {stat.hint}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* =========================================================================
              B2B FEATURE DETAILS
              ========================================================================= */}
          <section id="features" className="scroll-mt-20 border-b border-border py-14 lg:py-20">
            <div className="container">
              <SectionHeading
                eyebrow="B2B Hiring & Assessment Suite"
                title="Enterprise Capabilities Built for Technical Evaluation"
                description="Explore every B2B module in detail — asynchronous AI video screening, hybrid grading, 5-layer anti-cheat telemetry, ATS pipelines, and credit billing."
              />

              <div className="mt-12">
                <B2BFeatureDetails />
              </div>
            </div>
          </section>

          {/* =========================================================================
              B2B WORKFLOW
              ========================================================================= */}
          <section id="workflow" className="scroll-mt-20 border-b border-border bg-muted/20 py-14 lg:py-20">
            <div className="container">
              <SectionHeading
                eyebrow="Enterprise Execution Pipeline"
                title="How Hiring Teams Evaluate Talent on SkillGauge"
                description="Go from custom assessment authoring to proctored AI screening and shortlisted offers in four streamlined steps."
              />

              <div className="mt-12">
                <PlatformWorkflow lockedRole="company" />
              </div>
            </div>
          </section>

          {/* =========================================================================
              B2B USE CASES (COMPANIES VS UNIVERSITIES)
              ========================================================================= */}
          <section id="use-cases" className="border-b border-border py-14 lg:py-18">
            <div className="container">
              <SectionHeading
                eyebrow="Built for Organizations"
                title="Tailored for Hiring Teams & Academic Cohorts"
                description="One unified engine for fast-growing engineering teams, enterprises, and universities."
              />

              <div className="mt-10 grid gap-6 md:grid-cols-2">
                <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 shadow-card">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400">
                      <Building2 className="size-5" />
                    </span>
                    <Badge tone="indigo" size="sm">
                      Companies &amp; Recruiters
                    </Badge>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-foreground">
                    Technical Recruiting &amp; Job Portals
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Launch branded career pages, screen applicants automatically with coding + AI
                    video interviews, and collaborate across your hiring panel.
                  </p>
                  <ul className="mt-5 space-y-2.5 text-xs text-muted-foreground">
                    {[
                      { icon: Video, text: "Asynchronous AI video interviews with STRONG_HIRE to NO_HIRE verdicts" },
                      { icon: Users, text: "Multi-stage pipeline: Invited → Started → Completed → Shortlisted → Hired" },
                      { icon: ShieldCheck, text: "Friendly join codes & RBAC roles (Owner, Admin, Recruiter)" },
                    ].map((row) => (
                      <li key={row.text} className="flex items-start gap-2.5">
                        <row.icon className="mt-0.5 size-4 shrink-0 text-primary-500" />
                        <span>{row.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 shadow-card">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400">
                      <GraduationCap className="size-5" />
                    </span>
                    <Badge tone="indigo" size="sm">
                      Universities &amp; Bootcamps
                    </Badge>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-foreground">
                    Cohort Exams &amp; Live Coding Contests
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Run semester lab exams, placement prep tests, and campus hackathons with
                    tamper-proof timers and live synchronized leaderboards.
                  </p>
                  <ul className="mt-5 space-y-2.5 text-xs text-muted-foreground">
                    {[
                      { icon: Trophy, text: "Time-boxed contests with live leaderboards & tie-breaking" },
                      { icon: ClipboardList, text: "Hybrid auto-graded coding + MCQ + manual written grading" },
                      { icon: CheckCircle2, text: "Single-use student links & one-click CSV grade sheets" },
                    ].map((row) => (
                      <li key={row.text} className="flex items-start gap-2.5">
                        <row.icon className="mt-0.5 size-4 shrink-0 text-primary-500" />
                        <span>{row.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================================
              B2B FAQ
              ========================================================================= */}
          <section id="faq" className="scroll-mt-20 border-b border-border bg-muted/20 py-14 lg:py-20">
            <div className="container">
              <SectionHeading
                eyebrow="Enterprise FAQ"
                title="Questions From Hiring Teams"
                description="Details on pay-per-candidate credits, AI video proctoring, anti-cheat signals, and ATS exports."
              />
              <div className="mt-10">
                <FaqSection items={B2B_FAQ} />
              </div>
            </div>
          </section>

          {/* =========================================================================
              B2B FINAL CTA
              ========================================================================= */}
          <section className="py-14 lg:py-20 bg-gradient-to-b from-background to-muted/40">
            <div className="container">
              <div className="relative overflow-hidden rounded-3xl border border-primary-500/30 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 px-6 py-12 sm:px-12 text-white shadow-glow">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 grid-bg bg-grid opacity-15"
                />
                <div className="relative mx-auto max-w-2xl text-center">
                  <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
                    Ready to Upgrade Your Technical Hiring Pipeline?
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-white/90">
                    Launch your company workspace in minutes, invite your recruiting team with a join
                    code, and evaluate candidates with confidence.
                  </p>

                  <B2BFinalCtas />
                </div>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </HomeRouteGuard>
  );
}
