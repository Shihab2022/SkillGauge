"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import { useAssessments, useAssessmentSubmissions } from "@/hooks/useAssessments";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, PageHeader } from "@/components/ui/Card";
import { SelectField } from "@/components/ui/Select";
import { Spinner } from "@/components/ui/Primitives";
import {
  AI_PROVIDER_LABELS,
  learningAiApi,
  type DiagnoseFailureResponse,
  type PracticeAiLanguage,
} from "@/lib/api/learningAi";
import { formatDateTime, humanizeEnum } from "@/lib/utils";
import { languageLabel } from "@/lib/constants";
import type { Submission } from "@/lib/types.platform";

function mapSubmissionLanguage(raw?: string | null): PracticeAiLanguage {
  const value = (raw ?? "").toLowerCase();
  if (value.includes("python")) return "python";
  if (value.includes("type")) return "typescript";
  if (value.includes("go")) return "go";
  if (value.includes("java") && !value.includes("script")) return "java";
  return "javascript";
}

export default function SubmissionsPage() {
  return (
    <Suspense fallback={null}>
      <SubmissionsContent />
    </Suspense>
  );
}

function SubmissionsContent() {
  const searchParams = useSearchParams();
  const { data: assessments } = useAssessments({ limit: 100 });
  const [assessmentId, setAssessmentId] = useState(searchParams.get("assessment") ?? "");
  const { data, isLoading, isError } = useAssessmentSubmissions(
    assessmentId || undefined,
    { limit: 100 },
  );

  const options = (assessments?.data ?? []).map((a) => ({ value: a.id, label: a.title }));
  const submissions = data?.data ?? [];
  const [diagnosingId, setDiagnosingId] = useState<string | null>(null);
  const [activeDiagnosis, setActiveDiagnosis] = useState<{
    submission: Submission;
    report: DiagnoseFailureResponse;
  } | null>(null);

  const handleDiagnoseSubmission = async (s: Submission) => {
    if (!s.code?.trim()) {
      toast.info("This submission has no source code to diagnose.");
      return;
    }
    setDiagnosingId(s.id);
    try {
      const evalSummary = s.evaluationResult
        ? JSON.stringify(s.evaluationResult).slice(0, 1200)
        : undefined;
      const report = await learningAiApi.diagnoseFailure({
        problemTitle: s.problem?.title ?? "Coding Problem",
        problemDescription: `Assessment submission (${s.assessment?.title ?? "Assessment"}) status: ${s.status}.`,
        language: mapSubmissionLanguage(s.programmingLanguage),
        code: s.code,
        testCase: {
          index: 0,
          isHidden: true,
          input: evalSummary ?? "Assessment hidden test suite",
          actual: s.score != null ? `score ${s.score}` : s.status,
          error: s.status === "ERROR" || s.status === "PARTIAL" ? s.status : undefined,
        },
      });
      setActiveDiagnosis({ submission: s, report });
    } catch {
      toast.error("Could not diagnose this submission right now.");
    } finally {
      setDiagnosingId(null);
    }
  };

  return (
    <>
      <PageHeader
        title="Submissions"
        subtitle="Code and written answers submitted by candidates across your assessments"
      />
      <Card className="mb-4">
        <CardBody>
          <SelectField
            label="Assessment"
            placeholder="Select an assessment"
            value={assessmentId}
            onValueChange={setAssessmentId}
            options={options}
            className="max-w-md"
          />
        </CardBody>
      </Card>

      {!assessmentId ? (
        <Card>
          <CardBody className="py-10 text-center text-sm text-muted-foreground">
            Select an assessment to view its submissions. Coding answers are scored
            automatically against the hidden test cases; written answers queue for
            manual evaluation.
          </CardBody>
        </Card>
      ) : isLoading ? (
        <Spinner className="mx-auto my-12" />
      ) : isError ? (
        <Card>
          <CardBody className="py-10 text-center text-sm text-muted-foreground">
            Submissions could not be loaded for this assessment. You may not have
            access to it, or the exam was removed.
          </CardBody>
        </Card>
      ) : submissions.length === 0 ? (
        <Card>
          <CardBody className="py-10 text-center text-sm text-muted-foreground">
            No submissions for this assessment yet — they appear here as soon as
            candidates start answering questions.
          </CardBody>
        </Card>
      ) : (
        <Card>
          <CardBody className="p-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Candidate</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Problem</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Language</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Submitted</th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">Score</th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">AI</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((s: Submission) => (
                  <tr key={s.id} className="border-b border-border last:border-0">
                    <td className="px-4 py-3">
                      <p className="font-medium text-foreground">
                        {s.candidate?.name ?? "Candidate"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {s.candidate?.email ?? ""}
                      </p>
                    </td>
                    <td className="px-4 py-3 font-medium text-foreground">
                      {s.problem?.title ?? "Problem"}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {languageLabel(s.programmingLanguage)}
                    </td>
                    <td className="px-4 py-3"><StatusBadge status={s.status} /></td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {s.submittedAt ? formatDateTime(s.submittedAt) : "—"}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {s.score != null ? s.score : humanizeEnum(s.status)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {s.code?.trim() ? (
                        <Button
                          variant="outline"
                          size="sm"
                          loading={diagnosingId === s.id}
                          disabled={diagnosingId !== null}
                          onClick={() => void handleDiagnoseSubmission(s)}
                        >
                          {diagnosingId !== s.id && <Sparkles className="size-3.5" />}
                          Diagnose
                        </Button>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardBody>
        </Card>
      )}

      {activeDiagnosis && (
        <Card className="mt-4 border-primary-200/70 bg-primary-50/20 dark:border-primary-900/50 dark:bg-primary-950/15">
          <CardBody className="space-y-3 p-5 text-xs">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge tone={activeDiagnosis.report.provider === "heuristic" ? "gray" : "indigo"} size="sm">
                    <Sparkles className="size-3" />
                    {AI_PROVIDER_LABELS[activeDiagnosis.report.provider]}
                  </Badge>
                  <Badge tone="amber" size="sm">{activeDiagnosis.report.failureCategory}</Badge>
                </div>
                <p className="text-sm font-semibold text-foreground">
                  AI Diagnosis — {activeDiagnosis.submission.problem?.title ?? "Problem"} (
                  {activeDiagnosis.submission.candidate?.name ?? "Candidate"})
                </p>
              </div>
              <Button variant="ghost" size="iconSm" onClick={() => setActiveDiagnosis(null)}>
                <X className="size-4" />
              </Button>
            </div>
            <p className="text-foreground">{activeDiagnosis.report.summary}</p>
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">Root cause: </span>
              {activeDiagnosis.report.rootCause}
            </p>
            <ol className="space-y-1.5 rounded-lg border border-border bg-card p-3">
              {activeDiagnosis.report.dryRunSteps.map((step) => (
                <li key={step.step} className="flex gap-2">
                  <span className="font-mono font-semibold text-primary-600">{step.step}.</span>
                  <span>
                    <code className="rounded bg-muted px-1 py-0.5 font-mono">{step.state}</code>{" "}
                    <span className="text-muted-foreground">{step.note}</span>
                  </span>
                </li>
              ))}
            </ol>
            <ul className="space-y-1 text-muted-foreground">
              {activeDiagnosis.report.fixHints.map((hint, i) => (
                <li key={i} className="flex gap-1.5">
                  <span className="text-primary-600">•</span>
                  <span>{hint}</span>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
      )}
    </>
  );
}
