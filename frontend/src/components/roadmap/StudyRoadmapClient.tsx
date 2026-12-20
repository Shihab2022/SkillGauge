"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Code2,
  Loader2,
  Sparkles,
  Target,
  Terminal,
  TrendingDown,
  Trophy,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import {
  AI_PROVIDER_LABELS,
  learningAiApi,
  type StudyRoadmapResponse,
} from "@/lib/api/learningAi";
import { loadBank } from "@/lib/question-banks/load";
import { gradeAttempt } from "@/lib/question-banks/grading";
import type { ProblemIndexEntry } from "@/lib/practice/types";
import { PASS_PERCENT, useExamsHydrated, useExamsStore } from "@/store/exams";
import { usePracticeHydrated, usePracticeStore } from "@/store/practice";
import { useCompetitionsHydrated, useCompetitionsStore } from "@/store/competitions";
import { DIFFICULTY_LABELS, STATUS_TONES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ExamHistorySignal {
  technology: string;
  technologyLabel: string;
  topics: string[];
  scorePercent: number;
  passed: boolean;
  answeredCount: number;
}

const PRIORITY_TONES = {
  high: "red",
  medium: "amber",
  low: "blue",
} as const;

const FOCUS_LABELS = {
  foundations: "Foundations",
  builder: "Pattern Builder",
  "interview-ready": "Interview Ready",
} as const;

export function StudyRoadmapClient({
  problems,
  exams,
}: {
  problems: ProblemIndexEntry[];
  exams: Array<{ id: string; label: string }>;
}) {
  const practiceHydrated = usePracticeHydrated();
  const examsHydrated = useExamsHydrated();
  const competitionsHydrated = useCompetitionsHydrated();

  const solvedMap = usePracticeStore((s) => s.solved);
  const examAttempts = useExamsStore((s) => s.attempts);
  const competitions = useCompetitionsStore((s) => s.competitions);
  const competitionEntries = useCompetitionsStore((s) => s.entries);

  const [goal, setGoal] = useState("Crack full-stack & DSA technical interviews");
  const [hoursPerWeek, setHoursPerWeek] = useState(7);
  const [examSignals, setExamSignals] = useState<ExamHistorySignal[]>([]);
  const [roadmap, setRoadmap] = useState<StudyRoadmapResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const problemById = useMemo(() => {
    const map = new Map<string, ProblemIndexEntry>();
    for (const p of problems) map.set(p.id, p);
    return map;
  }, [problems]);

  // Grade submitted/expired MCQ exams lazily against their JSON banks so the
  // roadmap receives accurate per-technology & topic percentages.
  useEffect(() => {
    if (!examsHydrated) return;
    let active = true;
    const finished = examAttempts.filter((a) => a.status !== "IN_PROGRESS").slice(0, 25);
    if (finished.length === 0) {
      setExamSignals([]);
      return;
    }

    (async () => {
      const results: ExamHistorySignal[] = [];
      for (const attempt of finished) {
        try {
          const bank = await loadBank(attempt.technology);
          const graded = gradeAttempt(attempt, bank, PASS_PERCENT);
          results.push({
            technology: attempt.technology,
            technologyLabel: attempt.technologyLabel,
            topics: attempt.config.topics ?? [],
            scorePercent: Math.round(graded.percent),
            passed: graded.passed,
            answeredCount: graded.answered,
          });
        } catch {
          // Skip unreadable banks gracefully
        }
      }
      if (active) setExamSignals(results);
    })();

    return () => {
      active = false;
    };
  }, [examAttempts, examsHydrated]);

  const practiceHistory = useMemo(() => {
    return Object.values(solvedMap).map((rec) => {
      const meta = problemById.get(rec.problemId);
      return {
        problemId: rec.problemId,
        title: meta?.title ?? rec.problemId,
        difficulty: meta?.difficulty ?? "EASY",
        topics: meta?.topics ?? ["Algorithms"],
        attempts: rec.attempts,
        bestRatio: rec.bestRatio,
        solved: Boolean(rec.solvedAt),
      };
    });
  }, [problemById, solvedMap]);

  const competitionHistory = useMemo(() => {
    const compById = new Map(competitions.map((c) => [c.id, c]));
    return competitionEntries
      .filter((e) => e.status === "SUBMITTED")
      .slice(0, 20)
      .map((entry) => {
        const comp = compById.get(entry.competitionId);
        return {
          title: comp?.title ?? "Competition",
          tags: comp?.tags ?? [],
          percent: Math.round(entry.percent ?? 0),
          passed: Boolean(entry.passed),
        };
      });
  }, [competitionEntries, competitions]);

  const ready = practiceHydrated && examsHydrated && competitionsHydrated;

  const handleGenerate = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const unsolvedSample = problems
        .filter((p) => !solvedMap[p.id]?.solvedAt)
        .slice(0, 80);

      const response = await learningAiApi.roadmap({
        goal: goal.trim() || undefined,
        hoursPerWeek,
        practiceHistory: practiceHistory.slice(0, 120),
        examHistory: examSignals,
        competitionHistory,
        availableProblems: unsolvedSample.length ? unsolvedSample : problems.slice(0, 80),
        availableExams: exams,
      });
      setRoadmap(response);
      toast.success("Personalized 7-day study roadmap ready");
    } catch {
      toast.error("Could not generate your study roadmap right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Live Attempt Signals Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardBody className="flex items-center gap-3 p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-950/50 dark:text-primary-300">
              <Code2 className="size-5" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Practice History</p>
              <p className="text-lg font-bold text-foreground">
                {ready ? `${practiceHistory.length} attempted` : "…"}
              </p>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="flex items-center gap-3 p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300">
              <Award className="size-5" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">MCQ Exams</p>
              <p className="text-lg font-bold text-foreground">
                {ready ? `${examSignals.length} completed` : "…"}
              </p>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="flex items-center gap-3 p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300">
              <Trophy className="size-5" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Competitions</p>
              <p className="text-lg font-bold text-foreground">
                {ready ? `${competitionHistory.length} submitted` : "…"}
              </p>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Generator Controls */}
      <Card>
        <CardBody className="space-y-4 p-5">
          <div className="grid gap-4 md:grid-cols-[1fr_220px]">
            <label className="space-y-1.5 text-xs font-medium text-foreground">
              <span>Learning goal</span>
              <input
                type="text"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g. Master SQL joins and Dynamic Programming for backend interviews"
                className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary-500 focus:outline-none"
              />
            </label>

            <label className="space-y-1.5 text-xs font-medium text-foreground">
              <div className="flex items-center justify-between">
                <span>Weekly study budget</span>
                <span className="font-mono text-primary-600">{hoursPerWeek} hrs</span>
              </div>
              <input
                type="range"
                min={2}
                max={25}
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                className="mt-2 w-full accent-primary-600"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              Detects weak skill tags from your real browser attempt history and links directly to
              SkillGauge Practice problems, MCQ Exams, and Playground drills.
            </p>
            <Button
              variant="primary"
              onClick={() => void handleGenerate()}
              loading={loading}
              disabled={!ready || loading}
            >
              {!loading && <Sparkles className="size-4" />}
              {roadmap ? "Regenerate Weekly Plan" : "Generate My AI Study Roadmap"}
            </Button>
          </div>
        </CardBody>
      </Card>

      {loading && !roadmap && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/20 py-14 text-center">
          <Loader2 className="size-7 animate-spin text-primary-600" />
          <p className="mt-3 text-sm font-medium text-foreground">
            Analyzing your skill gaps with AI…
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Building a tailored 7-day plan linked to SkillGauge problems and exams.
          </p>
        </div>
      )}

      {roadmap && (
        <div className="space-y-6">
          {/* Overview */}
          <Card className="border-primary-200/70 bg-primary-50/30 dark:border-primary-900/50 dark:bg-primary-950/15">
            <CardBody className="space-y-3 p-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={roadmap.provider === "heuristic" ? "gray" : "indigo"} size="sm">
                  <Sparkles className="size-3" />
                  {AI_PROVIDER_LABELS[roadmap.provider]}
                </Badge>
                <Badge tone="blue" size="sm">
                  <Target className="size-3" />
                  {FOCUS_LABELS[roadmap.focusLevel]}
                </Badge>
              </div>
              <p className="text-sm leading-relaxed text-foreground">{roadmap.summary}</p>
              <p className="text-xs italic text-muted-foreground">
                Tip: {roadmap.motivationalTip}
              </p>
            </CardBody>
          </Card>

          {/* Weak Tags & Strengths */}
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardBody className="space-y-3 p-5">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <TrendingDown className="size-4 text-rose-600" />
                  Weak Skill Tags to Prioritize
                </h2>
                <div className="space-y-3">
                  {roadmap.weakTags.map((tag) => (
                    <div key={tag.tag} className="space-y-1.5 rounded-xl border border-border bg-muted/20 p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-foreground">{tag.tag}</span>
                          <Badge tone={PRIORITY_TONES[tag.priority]} size="sm">
                            {tag.priority} priority
                          </Badge>
                        </div>
                        <span className="font-mono text-xs text-muted-foreground">
                          {tag.score}% score
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all",
                            tag.priority === "high"
                              ? "bg-rose-500"
                              : tag.priority === "medium"
                                ? "bg-amber-500"
                                : "bg-sky-500",
                          )}
                          style={{ width: `${Math.max(8, Math.min(100, tag.score))}%` }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">{tag.reason}</p>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardBody className="space-y-3 p-5">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <CheckCircle2 className="size-4 text-emerald-600" />
                  Your Strengths
                </h2>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  {roadmap.strengths.map((s, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 rounded-lg border border-emerald-200/60 bg-emerald-50/40 px-3 py-2 text-emerald-900 dark:border-emerald-900/40 dark:bg-emerald-950/20 dark:text-emerald-200"
                    >
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </CardBody>
            </Card>
          </div>

          {/* Weekly Study Plan */}
          <div className="space-y-4">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <CalendarDays className="size-5 text-primary-600" />
              7-Day Personalized Study Plan
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              {roadmap.weeklyPlan.map((day) => (
                <Card key={day.day}>
                  <CardBody className="space-y-3 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Badge tone="indigo" size="sm">{day.day}</Badge>
                        <h3 className="text-sm font-semibold text-foreground">{day.focusTag}</h3>
                      </div>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="size-3.5" />
                        {day.estimatedMinutes} min
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-muted-foreground">{day.goal}</p>

                    <div className="space-y-2">
                      {day.tasks.map((task, idx) => {
                        const href =
                          task.type === "practice" && task.targetId
                            ? `/practice/${task.targetId}`
                            : task.type === "exam" && task.targetId
                              ? `/exams/${task.targetId}/start`
                              : task.type === "playground"
                                ? "/playground"
                                : "/practice";
                        const Icon =
                          task.type === "exam"
                            ? BookOpen
                            : task.type === "playground"
                              ? Terminal
                              : Code2;
                        return (
                          <Link
                            key={idx}
                            href={href}
                            className="group flex items-start justify-between gap-3 rounded-xl border border-border bg-muted/20 p-3 transition-colors hover:border-primary-400 hover:bg-primary-50/30 dark:hover:bg-primary-950/20"
                          >
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <Icon className="size-3.5 shrink-0 text-primary-600" />
                                <span className="text-xs font-semibold text-foreground">
                                  {task.title}
                                </span>
                                {task.difficulty && (
                                  <Badge
                                    tone={STATUS_TONES[task.difficulty] ?? "gray"}
                                    size="sm"
                                  >
                                    {DIFFICULTY_LABELS[task.difficulty] ?? task.difficulty}
                                  </Badge>
                                )}
                              </div>
                              <p className="text-[11px] leading-relaxed text-muted-foreground">
                                {task.reason}
                              </p>
                            </div>
                            <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary-600" />
                          </Link>
                        );
                      })}
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
