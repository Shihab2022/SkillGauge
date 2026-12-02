"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useMyAttempts } from "@/hooks/useAttempts";
import { useExamEnvironmentGuard } from "@/hooks/useExamEnvironmentGuard";
import { ExamTabRestrictionBanner } from "@/components/proctoring/ExamTabRestrictionBanner";
import { Card, CardBody, PageHeader } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Primitives";
import { formatDateTime } from "@/lib/utils";

export default function CandidateAttemptsPage() {
  const router = useRouter();
  const { data, isLoading } = useMyAttempts({ limit: 50 });
  const attempts = data?.data ?? [];
  const hasActiveAttempt = attempts.some((a) => a.status === "IN_PROGRESS");
  const envGuard = useExamEnvironmentGuard({ enabled: hasActiveAttempt });

  const handleResume = async (attemptId: string) => {
    envGuard.recheck();
    if (envGuard.hasOtherTabs) {
      toast.error("Close all other open tabs before resuming the assessment.");
      return;
    }
    await envGuard.requestFullscreen();
    router.push(`/candidate/attempts/${attemptId}`);
  };

  return (
    <>
      <PageHeader title="My attempts" subtitle="Every attempt you have started" />
      {hasActiveAttempt && (
        <ExamTabRestrictionBanner guard={envGuard} examLabel="assessment" className="mb-4" />
      )}
      {isLoading ? (
        <Spinner className="mx-auto my-12" />
      ) : attempts.length === 0 ? (
        <Card>
          <CardBody className="py-10 text-center text-sm text-muted-foreground">
            No attempts yet. Accept an invitation and start an assessment.
          </CardBody>
        </Card>
      ) : (
        <Card>
          <CardBody className="p-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Assessment</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Attempt</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Started</th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">Score</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {attempts.map((a) => (
                  <tr key={a.id} className="border-b border-border last:border-0">
                    <td className="px-4 py-3 font-medium text-foreground">
                      {a.assessment?.title ?? "Assessment"}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">#{a.attemptNumber}</td>
                    <td className="px-4 py-3"><StatusBadge status={a.status} /></td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {a.startedAt ? formatDateTime(a.startedAt) : "—"}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {a.score != null ? `${a.score}${a.maxScore ? ` / ${a.maxScore}` : ""}` : "—"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {a.status === "IN_PROGRESS" ? (
                        <Button
                          size="sm"
                          disabled={envGuard.hasOtherTabs}
                          onClick={() => void handleResume(a.id)}
                        >
                          Resume
                        </Button>
                      ) : a.status !== "NOT_STARTED" ? (
                        <Button size="sm" variant="outline" asChild>
                          <Link href={`/candidate/attempts/${a.id}`}>Review</Link>
                        </Button>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardBody>
        </Card>
      )}
    </>
  );
}
