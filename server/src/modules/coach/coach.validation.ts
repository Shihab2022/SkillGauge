import { z } from "zod";

export const analyzeCodeSchema = z.object({
  body: z.object({
    problemTitle: z.string().trim().min(1).max(200),
    problemDescription: z.string().trim().min(1).max(8000),
    language: z.enum(["javascript", "typescript", "python", "go", "java"]).default("javascript"),
    code: z.string().min(1, "Please write some code before analyzing").max(20000),
    constraints: z.array(z.string().max(300)).max(20).optional(),
    testSummary: z
      .object({
        passed: z.number().int().min(0),
        total: z.number().int().min(0),
        timedOut: z.boolean().optional(),
        error: z.string().max(1000).nullable().optional(),
      })
      .optional(),
  }),
});

export type AnalyzeCodeInput = z.infer<typeof analyzeCodeSchema>["body"];
