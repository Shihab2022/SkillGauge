import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Code2,
  Cpu,
  FileText,
  Globe2,
  Layers,
  Terminal,
} from "lucide-react";
import { B2CFinalCtas, B2CHeroCtas } from "@/components/marketing/AudienceCtaButtons";
import { B2CFeatureDetails } from "@/components/marketing/B2CFeatureDetails";
import { B2CHeroShowcase } from "@/components/marketing/B2CHeroShowcase";
import { FaqSection } from "@/components/marketing/FaqSection";
import { HomeRouteGuard } from "@/components/marketing/HomeRouteGuard";
import { PlatformWorkflow } from "@/components/marketing/PlatformWorkflow";
import { SectionHeading } from "@/components/marketing/SectionHeading";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { APP_NAME } from "@/lib/constants";
import { B2C_FAQ, B2C_STATS, LANDING_TRACKS } from "@/lib/marketing";

export const metadata: Metadata = {
  title: `${APP_NAME} for Developers (B2C) — Practice Coding, Build ATS Resumes & Get Certified`,
  description:
    "Free developer workspace: solve 1,146+ coding challenges, run 10 languages in-browser, score your ATS resume 0–100, earn tech certifications, and apply to verified jobs.",
  openGraph: {
    title: `${APP_NAME} for Developers (B2C) — Practice Coding & Prove Your Skills`,
    description:
      "Solve 1,146+ coding challenges, run 10 languages in your browser, build an ATS resume, and earn verified tech scorecards.",
    type: "website",
  },
};

const STAT_ICONS = [Code2, Terminal, Award, FileText];

const TRACK_ICONS: Record<string, React.ElementType> = {
  "Frontend & UI": Globe2,
  "Backend & Systems": Cpu,
  "DevOps & Cloud": Layers,
  "Computer Science": Code2,
};

export default function B2CHomePage() {
  return (
    <HomeRouteGuard mode="b2c">
      <div className="flex min-h-screen flex-col bg-background selection:bg-primary-500/20">
        <SiteHeader />

        <main id="top" className="flex-1">
          {/* =========================================================================
              B2C HERO SECTION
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
                    <span className="font-semibold text-foreground">B2C · For Developers</span>
                    <span className="text-muted-foreground">·</span>
                    <span>Practice, ATS Resume &amp; Certifications</span>
                    <ArrowRight className="size-3 shrink-0 text-primary-600 dark:text-primary-400 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  <h1 className="mt-5 text-3xl font-extrabold leading-[1.1] tracking-tight text-balance sm:text-4xl md:text-5xl">
                    Practice coding, build an ATS resume &amp;{" "}
                    <span className="gradient-text">land your next role.</span>
                  </h1>

                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg">
                    Solve 1,146+ coding challenges, run 10 programming languages in-browser, score
                    your resume 0–100 in Guest Mode, earn tech certifications, and apply directly to
                    verified engineering roles.
                  </p>

                  <B2CHeroCtas />

                  <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="size-4 shrink-0 text-primary-500" />
                      <span>Free forever for developers</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="size-4 shrink-0 text-primary-500" />
                      <span>Guest Mode compiler &amp; ATS resume</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="size-4 shrink-0 text-primary-500" />
                      <span>Verified scorecards &amp; certifications</span>
                    </li>
                  </ul>
                </div>

                <div className="relative min-w-0 w-full animate-fade-up animation-delay-200">
                  <B2CHeroShowcase />
                </div>
              </div>
            </div>

            {/* 4-Stat B2C Strip */}
            <div className="border-t border-border bg-muted/30">
              <div className="container grid grid-cols-2 gap-3 py-6 sm:gap-4 lg:grid-cols-4">
                {B2C_STATS.map((stat, idx) => {
                  const Icon = STAT_ICONS[idx] ?? Code2;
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
              B2C FEATURE DETAILS
              ========================================================================= */}
          <section id="features" className="scroll-mt-20 border-b border-border py-14 lg:py-20">
            <div className="container">
              <SectionHeading
                eyebrow="B2C Developer Suite"
                title="Everything You Need to Practice, Certify & Get Hired"
                description="Explore every developer feature in detail — from LeetCode-caliber drills and 10-language browser execution to deterministic ATS resume scoring."
              />

              <div className="mt-12">
                <B2CFeatureDetails />
              </div>
            </div>
          </section>

          {/* =========================================================================
              B2C DEVELOPER WORKFLOW
              ========================================================================= */}
          <section id="workflow" className="scroll-mt-20 border-b border-border bg-muted/20 py-14 lg:py-20">
            <div className="container">
              <SectionHeading
                eyebrow="Developer Journey"
                title="From First Challenge to Verified Job Offer"
                description="Follow a structured four-step engineering workflow right in your browser."
              />

              <div className="mt-12">
                <PlatformWorkflow lockedRole="developer" />
              </div>
            </div>
          </section>

          {/* =========================================================================
              SUPPORTED TECH STACKS
              ========================================================================= */}
          <section id="ecosystem" className="border-b border-border py-14 lg:py-18">
            <div className="container">
              <SectionHeading
                eyebrow="Tech Stacks"
                title="Practice & Certify Across Modern Engineering"
                description="Master frontend, backend, cloud, and core computer science skills."
              />

              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {LANDING_TRACKS.map((track) => {
                  const TrackIcon = TRACK_ICONS[track.category] ?? Code2;
                  return (
                    <div
                      key={track.category}
                      className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex size-9 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400">
                          <TrackIcon className="size-4" />
                        </span>
                        <h3 className="text-sm font-bold text-foreground">{track.category}</h3>
                      </div>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {track.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg border border-border/60 bg-muted/60 px-2 py-0.5 text-[11px] font-mono text-muted-foreground"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* =========================================================================
              B2C FAQ
              ========================================================================= */}
          <section id="faq" className="scroll-mt-20 border-b border-border bg-muted/20 py-14 lg:py-20">
            <div className="container">
              <SectionHeading
                eyebrow="Developer FAQ"
                title="Questions From Learners & Candidates"
                description="Everything about Guest Mode, browser runtimes, ATS resume scoring, and exams."
              />
              <div className="mt-10">
                <FaqSection items={B2C_FAQ} />
              </div>
            </div>
          </section>

          {/* =========================================================================
              B2C FINAL CTA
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
                    Ready to Level Up Your Engineering Career?
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-white/90">
                    Solve coding problems, optimize your ATS resume in Guest Mode, and prove your
                    skills with verified tech scorecards.
                  </p>

                  <B2CFinalCtas />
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
