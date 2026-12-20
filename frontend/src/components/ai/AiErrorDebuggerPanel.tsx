"use client";

import { AlertTriangle, Bug, CheckCircle2, RefreshCw, Sparkles, Wand2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CodeBlock } from "@/components/practice/CodeBlock";
import { AI_PROVIDER_LABELS, type DebugErrorResponse } from "@/lib/api/learningAi";

export function AiErrorDebuggerPanel({
  report,
  loading,
  error,
  hasSourceError,
  onDebug,
  onApplyFix,
}: {
  report: DebugErrorResponse | null;
  loading: boolean;
  error: string | null;
  hasSourceError: boolean;
  onDebug: () => void;
  onApplyFix?: (fixedCode: string) => void;
}) {
  if (!report && !loading) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/20 px-5 py-10 text-center">
        <span className="flex size-10 items-center justify-center rounded-full bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-300">
          <Bug className="size-5" />
        </span>
        <h3 className="mt-3 text-sm font-semibold text-foreground">
          AI Error &amp; Stack-Trace Debugger
        </h3>
        <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">
          {hasSourceError
            ? "Explain the latest runtime error, type error, or stderr in plain English with pinpoint line-level fixes."
            : "Run your code first. Whenever it throws an error or fails to compile, AI Debugger will pinpoint the failing line and propose a minimal fix."}
        </p>
        {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
        <Button
          variant="primary"
          size="sm"
          className="mt-4"
          onClick={onDebug}
          disabled={!hasSourceError}
        >
          <Bug className="size-4" />
          Explain Latest Error
        </Button>
      </div>
    );
  }

  if (loading && !report) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-muted/20 px-6 py-12 text-center">
        <RefreshCw className="size-5 animate-spin text-primary-600" />
        <p className="mt-3 text-sm font-medium text-foreground">Analyzing stack trace…</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Pinpointing the failing line and crafting a minimal fix.
        </p>
      </div>
    );
  }

  if (!report) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge tone={report.provider === "heuristic" ? "gray" : "indigo"} size="sm">
            <Sparkles className="size-3" />
            {AI_PROVIDER_LABELS[report.provider]}
          </Badge>
          <Badge tone="red" size="sm">
            <AlertTriangle className="size-3" />
            {report.errorType}
          </Badge>
          {report.lineNumber && (
            <Badge tone="amber" size="sm">
              Line {report.lineNumber}
            </Badge>
          )}
        </div>
        <Button variant="outline" size="sm" onClick={onDebug} loading={loading}>
          <RefreshCw className="size-3.5" />
          Re-diagnose
        </Button>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs text-destructive">
          {error}
        </div>
      )}

      <div className="rounded-xl border border-border bg-card p-3.5">
        <p className="text-xs font-semibold text-foreground">In plain English</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          {report.plainEnglishSummary}
        </p>
        <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Root cause
        </p>
        <p className="mt-0.5 font-mono text-[11.5px] leading-relaxed text-rose-600 dark:text-rose-400">
          {report.rootCause}
        </p>
      </div>

      {report.fixes.length > 0 && (
        <div className="space-y-2">
          <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-foreground">
            <Wand2 className="size-3.5 text-primary-600" />
            Line-level Fixes
          </h4>
          {report.fixes.map((fix, idx) => (
            <div key={idx} className="space-y-1.5 rounded-xl border border-border bg-muted/20 p-3">
              <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                {fix.line && <Badge tone="amber" size="sm">Line {fix.line}</Badge>}
                <span>{fix.explanation}</span>
              </div>
              {fix.before && (
                <pre className="overflow-x-auto rounded-md bg-rose-950/90 px-2.5 py-1.5 font-mono text-[11px] text-rose-200">
                  - {fix.before}
                </pre>
              )}
              {fix.after && (
                <pre className="overflow-x-auto rounded-md bg-emerald-950/90 px-2.5 py-1.5 font-mono text-[11px] text-emerald-200">
                  + {fix.after}
                </pre>
              )}
            </div>
          ))}
        </div>
      )}

      {report.fixedCode && (
        <CodeBlock
          code={report.fixedCode}
          label="Suggested Fix"
          tone="indigo"
          trailing={
            onApplyFix ? (
              <button
                type="button"
                onClick={() => onApplyFix(report.fixedCode)}
                className="rounded-md bg-primary-600 px-2 py-0.5 text-[11px] font-medium text-white transition-colors hover:bg-primary-700"
              >
                Apply fix
              </button>
            ) : undefined
          }
        />
      )}

      <div className="flex items-start gap-2 rounded-lg border border-emerald-200/70 bg-emerald-50/40 px-3 py-2 text-xs text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-emerald-200">
        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0" />
        <span>
          <span className="font-semibold">Prevention tip: </span>
          {report.preventionTip}
        </span>
      </div>
    </div>
  );
}
