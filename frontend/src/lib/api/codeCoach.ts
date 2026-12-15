import { apiPost } from "@/lib/api/client";
import { endpoints } from "./endpoints";

export interface CodeCoachAnalyzePayload {
  problemTitle: string;
  problemDescription: string;
  language: "javascript" | "typescript" | "python" | "go" | "java";
  code: string;
  constraints?: string[];
  testSummary?: {
    passed: number;
    total: number;
    timedOut?: boolean;
    error?: string | null;
  };
}

export interface CodeCoachReport {
  timeComplexity: string;
  spaceComplexity: string;
  complexityExplanation: string;
  optimalTimeComplexity: string;
  optimalSpaceComplexity: string;
  readinessScore: number;
  strengths: string[];
  codeSmells: string[];
  edgeCases: string[];
  refactoringTips: string[];
  refactoredCode: string;
  provider: "gemini" | "openai" | "heuristic";
}

export const codeCoachApi = {
  analyze: (payload: CodeCoachAnalyzePayload) =>
    apiPost<CodeCoachReport>(endpoints.codeCoach.analyze, payload, { timeout: 60_000 }),
};
