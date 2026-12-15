"use client";

import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Gauge,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Wand2,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CodeBlock } from "@/components/practice/CodeBlock";
import type { CodeCoachReport } from "@/lib/api/codeCoach";

const PROVIDER_LABELS: Record<CodeCoachReport["provider"], string> = {
  gemini: "Gemini AI",
  openai: "OpenAI LLM",
  heuristic: "Static Heuristic",
};

export function AiCodeCoachPanel({
  report,
  loading,
  error,
  onAnalyze,
  onApplyRefactor,
}: {
  report: CodeCoachReport | null;
  loading: boolean;
  error: string | null;
  onAnalyze: () => void;
  onApplyRefactor: (code: string) => void;
}) {
  if (!report && !loading) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/20 px-6 py-10 text-center">
        <div className="flex size-11 items-center justify-center rounded-full bg-primary-50 text-primary-600 dark:bg-primary-950/60 dark:text-primary-300">
          <Sparkles className="size-5" />
        </div>
        <h3 className="mt-4 text-sm font-semibold text-foreground">
          AI Code Coach &amp; Big-O Profiler
        </h3>
        <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-muted-foreground">
          Analyze your solution for theoretical time &amp; space complexity, hidden edge cases,
          code smells, and an idiomatic refactored version.
        </p>
        {error && (
          <p className="mt-3 text-xs text-destructive">{error}</p>
        )}
        <Button variant="primary" size="sm" className="mt-4" onClick={onAnalyze}>
          <Sparkles className="size-4" />
          Analyze My Code
        </Button>
      </div>
    );
  }

  if (loading && !report) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-muted/20 px-6 py-12 text-center">
        <RefreshCw className="size-6 animate-spin text-primary-600" />
        <p className="mt-3 text-sm font-medium text-foreground">
          Profiling complexity and code quality…
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Inspecting loops, memory allocations, and edge-case coverage.
        </p>
      </div>
    );
  }

  if (!report) return null;

  return (
    <div className="space-y-5">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Badge tone={report.provider === "heuristic" ? "gray" : "indigo"} size="sm">
            <Sparkles className="size-3" />
            {PROVIDER_LABELS[report.provider]}
          </Badge>
          <Badge
            tone={report.readinessScore >= 80 ? "green" : report.readinessScore >= 60 ? "amber" : "red"}
            size="sm"
          >
            Readiness {report.readinessScore}/100
          </Badge>
        </div>
        <Button variant="outline" size="sm" onClick={onAnalyze} loading={loading}>
          <RefreshCw className="size-3.5" />
          Re-analyze
        </Button>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs text-destructive">
          {error}
        </div>
      )}

      {/* Big-O Complexity Grid */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-muted/25 p-3.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            <Gauge className="size-3.5 text-primary-600" />
            Time Complexity
          </div>
          <p className="mt-1 font-mono text-lg font-bold text-foreground">
            {report.timeComplexity}
          </p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Optimal target: <span className="font-mono text-foreground">{report.optimalTimeComplexity}</span>
          </p>
        </div>

        <div className="rounded-xl border border-border bg-muted/25 p-3.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            <Cpu className="size-3.5 text-primary-600" />
            Space Complexity
          </div>
          <p className="mt-1 font-mono text-lg font-bold text-foreground">
            {report.spaceComplexity}
          </p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Optimal target: <span className="font-mono text-foreground">{report.optimalSpaceComplexity}</span>
          </p>
        </div>
      </div>

      <p className="rounded-lg border border-border bg-card px-3.5 py-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
        {report.complexityExplanation}
      </p>

      {/* Strengths */}
      {report.strengths.length > 0 && (
        <div className="space-y-1.5">
          <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="size-3.5" />
            Strengths
          </h4>
          <ul className="space-y-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {report.strengths.map((item, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-emerald-500">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Code Smells & Edge Cases */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-muted/20 p-3.5">
          <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">
            <AlertTriangle className="size-3.5" />
            Code Smells
          </h4>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {report.codeSmells.map((item, i) => (
              <li key={i} className="flex gap-1.5">
                <span className="text-amber-500">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-muted/20 p-3.5">
          <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-rose-700 dark:text-rose-400">
            <ShieldAlert className="size-3.5" />
            Edge Cases to Verify
          </h4>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {report.edgeCases.map((item, i) => (
              <li key={i} className="flex gap-1.5">
                <span className="text-rose-500">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Refactoring Tips */}
      {report.refactoringTips.length > 0 && (
        <div className="space-y-1.5">
          <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-foreground">
            <Wand2 className="size-3.5 text-primary-600" />
            Refactoring Suggestions
          </h4>
          <ul className="space-y-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {report.refactoringTips.map((item, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-primary-500">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Refactored Code */}
      {report.refactoredCode && (
        <CodeBlock
          code={report.refactoredCode}
          label="Idiomatic Refactor"
          tone="indigo"
          trailing={
            <button
              type="button"
              onClick={() => onApplyRefactor(report.refactoredCode)}
              className="rounded-md bg-primary-600 px-2 py-0.5 text-[11px] font-medium text-white transition-colors hover:bg-primary-700"
            >
              Apply to editor
            </button>
          }
        />
      )}
    </div>
  );
}
