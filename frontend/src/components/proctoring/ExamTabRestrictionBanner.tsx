"use client";

import { RefreshCw, ShieldAlert, ShieldCheck, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { ExamEnvironmentState } from "@/hooks/useExamEnvironmentGuard";
import { describeOpenTab } from "@/lib/exam-tab-guard";
import { cn } from "@/lib/utils";

interface ExamTabRestrictionBannerProps {
  guard: ExamEnvironmentState;
  examLabel?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Pre-entry status banner shown before a candidate enters an exam, AI interview,
 * assessment, or competition. Blocks entry with a clear explanation whenever
 * other SkillGauge tabs are open and automatically clears once they are closed.
 */
export function ExamTabRestrictionBanner({
  guard,
  examLabel = "exam",
  compact = false,
  className,
}: ExamTabRestrictionBannerProps) {
  if (guard.hasOtherTabs) {
    const visibleTabs = guard.otherTabs.slice(0, 4);
    const extraCount = guard.otherTabCount - visibleTabs.length;

    return (
      <div
        role="alert"
        className={cn(
          "rounded-xl border border-rose-300 bg-rose-50/90 text-rose-950 dark:border-rose-800/80 dark:bg-rose-950/40 dark:text-rose-100",
          compact ? "p-3.5 text-xs" : "p-4 text-sm",
          className,
        )}
      >
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 size-5 shrink-0 text-rose-600 dark:text-rose-400" />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold">
                Entry restricted — close all other open tabs first
              </p>
              <Badge tone="red" size="sm">
                {guard.otherTabCount} other {guard.otherTabCount === 1 ? "tab" : "tabs"} open
              </Badge>
            </div>

            <p className="text-xs leading-relaxed text-rose-900/90 dark:text-rose-200/90">
              You cannot enter the {examLabel} while other tabs are open. Please close all other
              SkillGauge tabs (and any external browser tabs or windows) — as soon as only this
              tab remains open, entry to the exam hall will unlock automatically.
            </p>

            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {visibleTabs.map((tab) => (
                <span
                  key={tab.id}
                  className="inline-flex items-center gap-1 rounded-md border border-rose-300/80 bg-white/80 px-2 py-0.5 font-mono text-[11px] text-rose-900 dark:border-rose-800 dark:bg-rose-950/70 dark:text-rose-200"
                >
                  <XCircle className="size-3 text-rose-500" />
                  {describeOpenTab(tab)}
                </span>
              ))}
              {extraCount > 0 && (
                <span className="inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium text-rose-800 dark:text-rose-200">
                  +{extraCount} more
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-[11px] font-medium text-rose-800/90 dark:text-rose-300/90">
                Waiting for other tabs to be closed…
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={guard.recheck}
                className="h-7 border-rose-300 bg-white/80 text-xs text-rose-900 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-100 dark:hover:bg-rose-900/60"
              >
                <RefreshCw className="size-3" />
                Re-check tabs
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "rounded-xl border border-emerald-300/80 bg-emerald-50/80 text-emerald-950 dark:border-emerald-800/80 dark:bg-emerald-950/30 dark:text-emerald-100",
        compact ? "p-3 text-xs" : "p-3.5 text-sm",
        className,
      )}
    >
      <div className="flex items-start gap-2.5">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold">
            Single-tab check passed — ready to enter the exam hall
          </p>
          <p className="mt-0.5 text-[11px] leading-relaxed text-emerald-900/85 dark:text-emerald-200/85">
            No other SkillGauge tabs are open. Keep all other browser tabs closed — starting the{" "}
            {examLabel} enters fullscreen mode and locks the exam hall if another tab is opened.
          </p>
        </div>
      </div>
    </div>
  );
}
