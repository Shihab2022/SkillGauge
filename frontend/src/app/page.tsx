import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Code2,
  Cpu,
  FileText,
  Globe2,
  Layers,
  Terminal,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AudienceTabs } from "@/components/marketing/AudienceTabs";
import { BentoFeatureShowcase } from "@/components/marketing/BentoFeatureShowcase";
import { FaqSection } from "@/components/marketing/FaqSection";
import { HeroShowcase } from "@/components/marketing/HeroShowcase";
import { HomeRouteGuard } from "@/components/marketing/HomeRouteGuard";
import { PlatformWorkflow } from "@/components/marketing/PlatformWorkflow";
import { SectionHeading } from "@/components/marketing/SectionHeading";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { APP_DESCRIPTION, APP_NAME } from "@/lib/constants";
import { LANDING_STATS, LANDING_TRACKS } from "@/lib/marketing";

export const metadata: Metadata = {
  title: `${APP_NAME} — Practice Coding, Prove Skills & Hire Faster`,
  description: APP_DESCRIPTION,
  openGraph: {
    title: `${APP_NAME} — Practice Coding, Prove Skills & Hire Faster`,
    description: APP_DESCRIPTION,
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

export default function HomePage() {
  return (
    <HomeRouteGuard mode="overview">
      <div className="flex min-h-screen flex-col bg-background selection:bg-primary-500/20">
      <SiteHeader />

      <main id="top" className="flex-1">
        {/* =========================================================================
            HERO SECTION (Fully Responsive)
            ========================================================================= */}
        <section className="relative overflow-hidden border-b border-border">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 grid-bg bg-grid opacity-30 mask-radial"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 h-[32rem] w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-primary-600/20 via-violet-500/15 to-sky-400/20 blur-3xl opacity-80"
          />

          <div className="container relative py-10 sm:py-14 lg:py-20">
            <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
              {/* Left Copy Column */}
              <div className="min-w-0 animate-fade-up">
                <Link
                  href="#features"
                  className="group inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-primary-500/30 bg-primary-500/10 px-3 py-1.5 text-xs font-medium text-primary-700 dark:text-primary-300 shadow-sm backdrop-blur-md transition-all hover:border-primary-500/50 hover:bg-primary-500/15"
                >
                  <span className="relative flex size-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  <span className="font-semibold text-foreground">All-in-One Platform</span>
                  <span className="text-muted-foreground">·</span>
                  <span>Practice, Resume &amp; Hiring</span>
                  <ArrowRight className="size-3 shrink-0 text-primary-500 transition-transform group-hover:translate-x-0.5" />
                </Link>

                <h1 className="mt-5 text-3xl font-extrabold leading-[1.1] tracking-tight text-balance sm:text-4xl md:text-5xl">
                  Practice coding, prove skills &amp;{" "}
                  <span className="gradient-text">hire faster.</span>
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg">
                  Solve 1,140+ coding challenges, build an ATS-ready resume, earn tech
                  certifications, or run AI video interviews—all in your browser.
                </p>

                {/* Main Action CTAs (Previous Button Names, Fully Responsive) */}
                <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <Button asChild size="lg" className="shadow-pop group w-full sm:w-auto">
                    <Link href="/practice">
                      <Code2 className="size-4" />
                      Start Practicing Free
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>

                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-border/80 bg-card/70 backdrop-blur-sm hover:border-primary-500/40"
                  >
                    <Link href="/resume-builder">
                      <FileText className="size-4 text-primary-500" />
                      Build ATS Resume
                      <Badge tone="green" size="sm" className="ml-1 py-0 px-1.5 text-[10px]">
                        Guest Mode
                      </Badge>
                    </Link>
                  </Button>

                  <Button asChild size="lg" variant="ghost" className="w-full sm:w-auto">
                    <Link href="/register/company">
                      <Building2 className="size-4" />
                      For Companies &amp; Teams
                    </Link>
                  </Button>
                </div>

                {/* Key Guarantees */}
                <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
                    <span>Free for developers</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
                    <span>Runs in any browser</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
                    <span>Smart anti-cheat proctoring</span>
                  </li>
                </ul>
              </div>

              {/* Right Interactive Showcase */}
              <div className="relative min-w-0 w-full animate-fade-up animation-delay-200">
                <HeroShowcase />
              </div>
            </div>
          </div>

          {/* Compact 4-Stat Strip */}
          <div className="border-t border-border bg-muted/30">
            <div className="container grid grid-cols-2 gap-3 py-6 sm:gap-4 lg:grid-cols-4">
              {LANDING_STATS.map((stat, idx) => {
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
            BENTO GRID FEATURE SHOWCASE (Engineered Capabilities)
            ========================================================================= */}
        <section id="features" className="scroll-mt-20 border-b border-border py-14 lg:py-20">
          <div className="container">
            <SectionHeading
              eyebrow="Engineered Capabilities"
              title="The Full-Stack Developer Assessment Platform"
              description="From algorithmic drills to AI video interviews and ATS resumes — built on one unified platform."
            />

            <div className="mt-12">
              <BentoFeatureShowcase />
            </div>
          </div>
        </section>

        {/* =========================================================================
            INTERACTIVE PLATFORM WORKFLOW PIPELINE
            ========================================================================= */}
        <section id="workflow" className="scroll-mt-20 border-b border-border bg-muted/20 py-14 lg:py-20">
          <div className="container">
            <SectionHeading
              eyebrow="Execution Pipeline"
              title="How SkillGauge Works: From Practice to Hired"
              description="Whether you are an engineer sharpening your skills or a team evaluating candidates, follow a simple four-step flow."
            />

            <div className="mt-12">
              <PlatformWorkflow />
            </div>
          </div>
        </section>

        {/* =========================================================================
            AUDIENCE SPLIT (Engineered for Both Sides of the Technical Table)
            ========================================================================= */}
        <section id="solutions" className="scroll-mt-20 border-b border-border bg-muted/40 py-14 lg:py-20">
          <div className="container">
            <SectionHeading
              eyebrow="Tailored Solutions"
              title="Engineered for Both Sides of the Technical Table"
              description="Built for individual developers proving real skills and hiring teams evaluating talent at scale."
            />

            <div className="mt-12">
              <AudienceTabs />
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
              title="Skills Across Modern Engineering"
              description="Practice problems and take certification exams across frontend, backend, cloud, and CS."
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
            FAQ
            ========================================================================= */}
        <section id="faq" className="scroll-mt-20 border-b border-border bg-muted/20 py-14 lg:py-20">
          <div className="container">
            <SectionHeading
              eyebrow="FAQ"
              title="Quick Answers"
              description="Common questions from developers and hiring teams."
            />
            <div className="mt-10">
              <FaqSection />
            </div>
          </div>
        </section>

        {/* =========================================================================
            FINAL CTA
            ========================================================================= */}
        <section className="py-14 lg:py-20 bg-gradient-to-b from-background to-muted/40">
          <div className="container">
            <div className="relative overflow-hidden rounded-3xl border border-primary-500/30 bg-gradient-to-br from-primary-600 via-primary-700 to-violet-900 px-6 py-12 sm:px-12 text-white shadow-glow">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 grid-bg bg-grid opacity-15"
              />
              <div className="relative mx-auto max-w-2xl text-center">
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
                  Ready to Try SkillGauge?
                </h2>
                <p className="mt-3 text-sm sm:text-base text-white/90">
                  Start practicing for free as a developer, or set up your company workspace in minutes.
                </p>

                <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
                  <Button asChild size="lg" variant="secondary" className="shadow-lg group">
                    <Link href="/register">
                      Start Practicing Free
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                  >
                    <Link href="/register/company">
                      Create Company Workspace
                    </Link>
                  </Button>
                </div>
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
