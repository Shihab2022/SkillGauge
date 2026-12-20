import { z } from "zod";

export const playgroundLanguageEnum = z.enum([
  "javascript",
  "typescript",
  "python",
  "sql",
  "go",
  "java",
  "html",
  "css",
  "tailwind",
  "reactmui",
]);

export const practiceLanguageEnum = z.enum([
  "javascript",
  "typescript",
  "python",
  "go",
  "java",
]);

export const socraticTutorSchema = z.object({
  body: z.object({
    problemTitle: z.string().trim().min(1).max(200),
    problemDescription: z.string().trim().min(1).max(8000),
    language: practiceLanguageEnum.default("javascript"),
    code: z.string().max(20000).default(""),
    topics: z.array(z.string().max(80)).max(15).optional(),
    constraints: z.array(z.string().max(300)).max(20).optional(),
    hintLevel: z.number().int().min(1).max(4).default(1),
    history: z
      .array(
        z.object({
          role: z.enum(["user", "assistant"]),
          content: z.string().min(1).max(3000),
        }),
      )
      .max(20)
      .default([]),
    userMessage: z.string().trim().min(1, "Please ask a question or share where you are stuck").max(2000),
  }),
});

export const debugErrorSchema = z.object({
  body: z.object({
    language: playgroundLanguageEnum.default("javascript"),
    code: z.string().min(1, "Please provide the code snippet to debug").max(20000),
    errorMessage: z.string().trim().min(1, "Please provide the error message or stderr").max(4000),
    stderr: z.string().max(4000).optional(),
    location: z.string().max(200).optional(),
    problemTitle: z.string().max(200).optional(),
  }),
});

export const translateCodeSchema = z.object({
  body: z
    .object({
      sourceLanguage: playgroundLanguageEnum,
      targetLanguage: playgroundLanguageEnum,
      code: z.string().min(1, "Please provide code to translate").max(20000),
    })
    .refine((data) => data.sourceLanguage !== data.targetLanguage, {
      message: "Choose a different target language than the source language",
      path: ["targetLanguage"],
    }),
});

export const sqlAssistantSchema = z.object({
  body: z
    .object({
      mode: z.enum(["generate", "explain", "optimize"]).default("generate"),
      prompt: z.string().trim().max(2000).optional(),
      sql: z.string().max(12000).optional(),
      schema: z.string().trim().min(1).max(10000),
      queryPlan: z.string().max(6000).optional(),
    })
    .refine(
      (data) =>
        data.mode === "generate"
          ? Boolean(data.prompt && data.prompt.trim().length > 0)
          : Boolean(data.sql && data.sql.trim().length > 0),
      {
        message: "Provide a natural-language prompt for generate mode, or a SQL query for explain/optimize mode",
        path: ["prompt"],
      },
    ),
});

export const diagnoseFailureSchema = z.object({
  body: z.object({
    problemTitle: z.string().trim().min(1).max(200),
    problemDescription: z.string().trim().min(1).max(8000),
    functionName: z.string().max(120).optional(),
    language: practiceLanguageEnum.default("javascript"),
    code: z.string().min(1, "Candidate code is required to diagnose a failure").max(20000),
    constraints: z.array(z.string().max(300)).max(20).optional(),
    logs: z.array(z.string().max(500)).max(40).optional(),
    testCase: z.object({
      index: z.number().int().min(0),
      isHidden: z.boolean().default(false),
      input: z.string().max(2000),
      expected: z.string().max(2000).optional(),
      actual: z.string().max(2000).optional(),
      error: z.string().max(2000).optional(),
    }),
  }),
});

export const studyRoadmapSchema = z.object({
  body: z.object({
    goal: z.string().trim().max(500).optional(),
    hoursPerWeek: z.number().min(1).max(40).default(7),
    practiceHistory: z
      .array(
        z.object({
          problemId: z.string().max(120),
          title: z.string().max(200),
          difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).default("EASY"),
          topics: z.array(z.string().max(80)).max(10),
          attempts: z.number().int().min(0),
          bestRatio: z.number().min(0).max(1),
          solved: z.boolean(),
        }),
      )
      .max(200)
      .default([]),
    examHistory: z
      .array(
        z.object({
          technology: z.string().max(80),
          technologyLabel: z.string().max(120),
          topics: z.array(z.string().max(80)).max(15).default([]),
          scorePercent: z.number().min(0).max(100),
          passed: z.boolean(),
          answeredCount: z.number().int().min(0).default(0),
        }),
      )
      .max(100)
      .default([]),
    competitionHistory: z
      .array(
        z.object({
          title: z.string().max(200),
          tags: z.array(z.string().max(80)).max(15).default([]),
          percent: z.number().min(0).max(100),
          passed: z.boolean(),
        }),
      )
      .max(100)
      .default([]),
    availableProblems: z
      .array(
        z.object({
          id: z.string().max(120),
          title: z.string().max(200),
          difficulty: z.enum(["EASY", "MEDIUM", "HARD"]),
          topics: z.array(z.string().max(80)).max(10),
        }),
      )
      .max(120)
      .default([]),
    availableExams: z
      .array(
        z.object({
          id: z.string().max(80),
          label: z.string().max(120),
        }),
      )
      .max(30)
      .default([]),
  }),
});

export type PlaygroundLang = z.infer<typeof playgroundLanguageEnum>;
export type SocraticTutorInput = z.infer<typeof socraticTutorSchema>["body"];
export type DebugErrorInput = z.infer<typeof debugErrorSchema>["body"];
export type TranslateCodeInput = z.infer<typeof translateCodeSchema>["body"];
export type SqlAssistantInput = z.infer<typeof sqlAssistantSchema>["body"];
export type DiagnoseFailureInput = z.infer<typeof diagnoseFailureSchema>["body"];
export type StudyRoadmapInput = z.infer<typeof studyRoadmapSchema>["body"];
