import type { Metadata } from "next";
import { ExamShell } from "@/components/exams/ExamShell";
import { SectionHeading } from "@/components/marketing/SectionHeading";
import { StudyRoadmapClient } from "@/components/roadmap/StudyRoadmapClient";
import { CURATED_PROBLEMS } from "@/lib/practice/index";
import { TECHNOLOGIES } from "@/lib/question-banks/registry";

export const metadata: Metadata = {
  title: "AI Study Roadmap",
  description:
    "Detect weak skill tags from your Practice, Exam, and Competition attempt history and generate a personalized weekly study roadmap powered by Gemini AI.",
};

export default function StudyRoadmapPage() {
  const problems = CURATED_PROBLEMS.map((p) => ({
    id: p.id,
    number: p.number,
    title: p.title,
    difficulty: p.difficulty,
    topics: p.topics,
  }));

  const exams = TECHNOLOGIES.map((t) => ({
    id: t.id,
    label: t.label,
  }));

  return (
    <ExamShell>
      <div className="container max-w-5xl py-14">
        <SectionHeading
          eyebrow="Personalized AI learning"
          title="Your AI Study Roadmap"
          description="SkillGauge analyzes your Practice Arena, MCQ Exam, and Competition history to surface weak skill tags and build a 7-day study plan linked straight to real problems."
        />
        <div className="mt-8">
          <StudyRoadmapClient problems={problems} exams={exams} />
        </div>
      </div>
    </ExamShell>
  );
}
