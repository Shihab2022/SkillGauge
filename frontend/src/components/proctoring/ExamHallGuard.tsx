"use client";

import { AlertTriangle, Maximize2, RefreshCw, ShieldAlert, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import {
  useExamEnvironmentGuard,
  type ExamEnvironmentState,
} from "@/hooks/useExamEnvironmentGuard";
import { describeOpenTab } from "@/lib/exam-tab-guard";

interface ExamHallGuardProps {
  /** Only lock the viewport while the exam/interview is actively in progress. */
  enabled: boolean;
  examLabel?: string;
  /** Optional shared guard instance if the parent already tracks environment state. */
  guard?: ExamEnvironmentState;
  children: React.ReactNode;
}

/**
 * Wraps an active exam/interview/attempt ("the exam hall").
 *
 * Keeps `children` mounted (preserving timers, answers, and media streams)
 * while obscuring and disabling interaction whenever another SkillGauge tab is
 * open, the window loses focus/visibility, or fullscreen is exited. Once all
 * restrictions are resolved, the exam hall automatically unlocks.
 */
export function ExamHallGuard({
  enabled,
  examLabel = "exam",
  guard: externalGuard,
  children,
}: ExamHallGuardProps) {
  const internalGuard = useExamEnvironmentGuard({
    enabled: enabled && !externalGuard,
    requireFullscreen: true,
  });
  const guard = externalGuard ?? internalGuard;

  const locked = enabled && !guard.inExamHallCompliant;

  const visibleTabs = guard.otherTabs.slice(0, 5);
  const extraCount = guard.otherTabCount - visibleTabs.length;

  let title = "Fullscreen Required to Enter Exam Hall";
  let description = `Fullscreen mode is required while taking this ${examLabel}. Close any other browser tabs or windows and click below to enter fullscreen and continue.`;
  let Icon = Maximize2;
  let tone: "destructive" | "warning" = "warning";

  if (guard.hasOtherTabs) {
    Icon = ShieldAlert;
    tone = "destructive";
    title = "Exam Hall Restricted — Close Other Open Tabs";
    description = `You currently have ${guard.otherTabCount} other SkillGauge ${
      guard.otherTabCount === 1 ? "tab" : "tabs"
    } open. You cannot stay in the ${examLabel} hall while other tabs are open. Close all other tabs to automatically continue.`;
  } else if (!guard.isVisible || !guard.isFocused) {
    Icon = AlertTriangle;
    tone = "destructive";
    title = "Exam Window Focus Required";
    description = `You navigated away from the ${examLabel} window. Keep only this tab open, close any other windows or tabs, and click below to return to the exam hall.`;
  }

  return (
    <>
      <div
        aria-hidden={locked || undefined}
        className={locked ? "pointer-events-none select-none blur-sm" : undefined}
      >
        {children}
      </div>

      {locked && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exam-hall-guard-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-4 backdrop-blur-md"
        >
          <Card className="w-full max-w-lg border-border shadow-2xl">
            <CardBody className="space-y-5 p-6">
              <div className="flex items-start gap-3">
                <div
                  className={
                    tone === "destructive"
                      ? "flex size-11 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400"
                      : "flex size-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400"
                  }
                >
                  <Icon className="size-6" />
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2
                      id="exam-hall-guard-title"
                      className="text-lg font-semibold text-foreground"
                    >
                      {title}
                    </h2>
                    {guard.hasOtherTabs && (
                      <Badge tone="red" size="sm">
                        {guard.otherTabCount} open
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </div>

              {guard.hasOtherTabs && (
                <div className="space-y-2 rounded-lg border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900/70 dark:bg-rose-950/30">
                  <p className="text-xs font-semibold text-rose-900 dark:text-rose-200">
                    Open tabs blocking exam entry:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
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
                      <span className="text-xs font-medium text-rose-800 dark:text-rose-200">
                        +{extraCount} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                {guard.hasOtherTabs ? (
                  <Button type="button" variant="outline" onClick={guard.recheck}>
                    <RefreshCw className="size-4" />
                    Re-check open tabs
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={async () => {
                      await guard.requestFullscreen();
                      guard.recheck();
                    }}
                  >
                    <Maximize2 className="size-4" />
                    {guard.fullscreenSupported && !guard.isFullscreen
                      ? "Enter Fullscreen & Enter Exam Hall"
                      : "Resume Exam Hall"}
                  </Button>
                )}
              </div>
            </CardBody>
          </Card>
        </div>
      )}
    </>
  );
}
