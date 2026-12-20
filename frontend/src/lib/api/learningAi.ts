import { apiGet, apiPost } from "@/lib/api/client";
import type { PlaygroundLanguage } from "@/lib/playground/types";
import { endpoints } from "./endpoints";

export type AiProvider = "gemini" | "openai" | "heuristic";
export type PracticeAiLanguage = "javascript" | "typescript" | "python" | "go" | "java";

export interface AiStatusResponse {
  enabled: boolean;
  provider: AiProvider;
  model: string;
}

/* -------------------------------------------------- #18 Socratic Hint Tutor */

export interface TutorMessage {
  role: "user" | "assistant";
  content: string;
}

export interface SocraticTutorPayload {
  problemTitle: string;
  problemDescription: string;
  language: PracticeAiLanguage;
  code: string;
  topics?: string[];
  constraints?: string[];
  hintLevel: number;
  history: TutorMessage[];
  userMessage: string;
}

export interface SocraticTutorResponse {
  reply: string;
  guidingQuestion: string;
  hintLevel: number;
  suggestedNextStep: string;
  conceptsToThinkAbout: string[];
  spoilerGuardApplied: boolean;
  provider: AiProvider;
}

/* --------------------------------------------- #19 Error & Stack-Trace Debug */

export interface LineFix {
  line: number | null;
  explanation: string;
  before: string;
  after: string;
}

export interface DebugErrorPayload {
  language: PlaygroundLanguage;
  code: string;
  errorMessage: string;
  stderr?: string;
  location?: string;
  problemTitle?: string;
}

export interface DebugErrorResponse {
  errorType: string;
  plainEnglishSummary: string;
  rootCause: string;
  lineNumber: number | null;
  fixes: LineFix[];
  fixedCode: string;
  preventionTip: string;
  provider: AiProvider;
}

/* ------------------------------------------- #20 Multi-Language Translator */

export interface TranslateCodePayload {
  sourceLanguage: PlaygroundLanguage;
  targetLanguage: PlaygroundLanguage;
  code: string;
}

export interface TranslateCodeResponse {
  sourceLanguage: PlaygroundLanguage;
  targetLanguage: PlaygroundLanguage;
  translatedCode: string;
  notes: string[];
  idiomsChanged: string[];
  caveats: string[];
  provider: AiProvider;
}

/* -------------------------------------- #21 SQL Query Builder & Explainer */

export interface SqlAssistantPayload {
  mode: "generate" | "explain" | "optimize";
  prompt?: string;
  sql?: string;
  schema: string;
  queryPlan?: string;
}

export interface SqlAssistantResponse {
  mode: "generate" | "explain" | "optimize";
  sql: string;
  explanation: string;
  queryPlanSummary: string;
  joinFeedback: string[];
  optimizationTips: string[];
  indexesSuggested: string[];
  tablesUsed: string[];
  provider: AiProvider;
}

/* ------------------------------------------------ #22 Test Failure Diagnoser */

export interface DiagnoseFailurePayload {
  problemTitle: string;
  problemDescription: string;
  functionName?: string;
  language: PracticeAiLanguage;
  code: string;
  constraints?: string[];
  logs?: string[];
  testCase: {
    index: number;
    isHidden: boolean;
    input: string;
    expected?: string;
    actual?: string;
    error?: string;
  };
}

export interface DryRunStep {
  step: number;
  state: string;
  note: string;
}

export interface DiagnoseFailureResponse {
  failureCategory:
    | "wrong-answer"
    | "runtime-error"
    | "edge-case"
    | "off-by-one"
    | "type-mismatch"
    | "timeout";
  summary: string;
  rootCause: string;
  dryRunSteps: DryRunStep[];
  expectedVsActual: string;
  fixHints: string[];
  spoilerSafe: boolean;
  provider: AiProvider;
}

/* ---------------------------------------- #23 Personalized Study Roadmap */

export interface StudyRoadmapPayload {
  goal?: string;
  hoursPerWeek: number;
  practiceHistory: Array<{
    problemId: string;
    title: string;
    difficulty: "EASY" | "MEDIUM" | "HARD";
    topics: string[];
    attempts: number;
    bestRatio: number;
    solved: boolean;
  }>;
  examHistory: Array<{
    technology: string;
    technologyLabel: string;
    topics: string[];
    scorePercent: number;
    passed: boolean;
    answeredCount: number;
  }>;
  competitionHistory: Array<{
    title: string;
    tags: string[];
    percent: number;
    passed: boolean;
  }>;
  availableProblems: Array<{
    id: string;
    title: string;
    difficulty: "EASY" | "MEDIUM" | "HARD";
    topics: string[];
  }>;
  availableExams: Array<{
    id: string;
    label: string;
  }>;
}

export interface WeakTag {
  tag: string;
  score: number;
  priority: "high" | "medium" | "low";
  reason: string;
}

export interface RoadmapTask {
  type: "practice" | "exam" | "playground";
  title: string;
  targetId?: string;
  difficulty?: "EASY" | "MEDIUM" | "HARD";
  reason: string;
}

export interface WeeklyPlanDay {
  day: string;
  focusTag: string;
  goal: string;
  estimatedMinutes: number;
  tasks: RoadmapTask[];
}

export interface StudyRoadmapResponse {
  summary: string;
  focusLevel: "foundations" | "builder" | "interview-ready";
  weakTags: WeakTag[];
  strengths: string[];
  weeklyPlan: WeeklyPlanDay[];
  motivationalTip: string;
  provider: AiProvider;
}

export const AI_PROVIDER_LABELS: Record<AiProvider, string> = {
  gemini: "Gemini AI",
  openai: "OpenAI LLM",
  heuristic: "Offline Fallback",
};

export const learningAiApi = {
  status: () => apiGet<AiStatusResponse>(endpoints.learningAi.status),
  tutor: (payload: SocraticTutorPayload) =>
    apiPost<SocraticTutorResponse>(endpoints.learningAi.tutor, payload, { timeout: 60_000 }),
  debug: (payload: DebugErrorPayload) =>
    apiPost<DebugErrorResponse>(endpoints.learningAi.debug, payload, { timeout: 60_000 }),
  translate: (payload: TranslateCodePayload) =>
    apiPost<TranslateCodeResponse>(endpoints.learningAi.translate, payload, { timeout: 60_000 }),
  sql: (payload: SqlAssistantPayload) =>
    apiPost<SqlAssistantResponse>(endpoints.learningAi.sql, payload, { timeout: 60_000 }),
  diagnoseFailure: (payload: DiagnoseFailurePayload) =>
    apiPost<DiagnoseFailureResponse>(endpoints.learningAi.diagnoseFailure, payload, {
      timeout: 60_000,
    }),
  roadmap: (payload: StudyRoadmapPayload) =>
    apiPost<StudyRoadmapResponse>(endpoints.learningAi.roadmap, payload, { timeout: 60_000 }),
};
