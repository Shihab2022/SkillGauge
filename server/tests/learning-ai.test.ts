import axios from "axios";
import request from "supertest";
import { afterEach, describe, expect, it, vi } from "vitest";
import app from "../src/app";
import config from "../src/config";
import { runSocraticTutor } from "../src/modules/learning-ai/tutor.service";
import { debugCodeError } from "../src/modules/learning-ai/debugger.service";
import { translateCodeSnippet } from "../src/modules/learning-ai/translator.service";
import { runSqlAssistant } from "../src/modules/learning-ai/sql.service";
import { diagnoseTestFailure } from "../src/modules/learning-ai/diagnoser.service";
import { computeTagSignals, generateStudyRoadmap } from "../src/modules/learning-ai/roadmap.service";

function mockGeminiJson(payload: Record<string, unknown>) {
  return vi.spyOn(axios, "post").mockResolvedValueOnce({
    data: {
      candidates: [
        {
          content: {
            parts: [{ text: JSON.stringify(payload) }],
          },
        },
      ],
    },
  } as never);
}

describe("AI Learning Suite (6 Features)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("#18 Socratic Tutor sends multi-turn history to Gemini and redacts spoiler code blocks", async () => {
    const prev = { ...config.ai };
    config.ai.enabled = true;
    config.ai.provider = "gemini";
    config.ai.api_key = "AIzaTestKey123";
    config.ai.model = "gemini-2.5-flash";

    const spy = mockGeminiJson({
      reply:
        "Think about complements.\n```js\nfunction twoSum(nums, target) {\n  const m = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    if (m.has(target - nums[i])) return [m.get(target - nums[i]), i];\n    m.set(nums[i], i);\n  }\n}\n```",
      guidingQuestion: "What value are you looking up at index i?",
      suggestedNextStep: "Write down the complement for Example 1.",
      conceptsToThinkAbout: ["Hash Map", "Complement"],
    });

    try {
      const res = await runSocraticTutor({
        problemTitle: "Two Sum",
        problemDescription: "Find indices of two numbers adding to target.",
        language: "javascript",
        code: "function twoSum(nums, target) {}",
        topics: ["Arrays", "Hash Map"],
        hintLevel: 2,
        history: [
          { role: "user", content: "I tried nested loops" },
          { role: "assistant", content: "Can you avoid scanning twice?" },
        ],
        userMessage: "Can you give me the next hint?",
      });

      expect(res.provider).toBe("gemini");
      expect(res.spoilerGuardApplied).toBe(true);
      expect(res.reply).toContain("spoiler guard");
      expect(res.reply).not.toContain("const m = new Map()");
      const sentBody = spy.mock.calls[0]?.[1] as { contents: Array<{ role: string }> };
      expect(sentBody.contents.map((c) => c.role)).toEqual(["user", "model", "user"]);
    } finally {
      Object.assign(config.ai, prev);
    }
  });

  it("#19 Debugger extracts line number and explains error cleanly (offline fallback)", async () => {
    const prev = { ...config.ai };
    config.ai.enabled = false;
    try {
      const res = await debugCodeError({
        language: "javascript",
        code: "const x = null;\nconsole.log(x.foo);",
        errorMessage: "TypeError: Cannot read properties of null (reading 'foo')",
        location: "line 2, column 15",
      });
      expect(res.provider).toBe("heuristic");
      expect(res.errorType).toBe("TypeError");
      expect(res.lineNumber).toBe(2);
      expect(res.fixes[0]?.line).toBe(2);
    } finally {
      Object.assign(config.ai, prev);
    }
  });

  it("#20 Translator strips fences from Gemini output and validates different target language", async () => {
    const prev = { ...config.ai };
    config.ai.enabled = true;
    config.ai.provider = "gemini";
    config.ai.api_key = "AIzaTestKey123";
    config.ai.model = "gemini-2.5-flash";

    mockGeminiJson({
      translatedCode: "```python\ndef add(a, b):\n    return a + b\n```",
      notes: ["Converted arrow function to Python def."],
      idiomsChanged: ["JS arrow -> Python def"],
      caveats: ["Python uses dynamic typing."],
    });

    try {
      const res = await translateCodeSnippet({
        sourceLanguage: "javascript",
        targetLanguage: "python",
        code: "const add = (a, b) => a + b;",
      });
      expect(res.provider).toBe("gemini");
      expect(res.translatedCode).toBe("def add(a, b):\n    return a + b");
    } finally {
      Object.assign(config.ai, prev);
    }
  });

  it("#21 SQL Assistant detects JOIN issues and generates SQLite queries", async () => {
    const prev = { ...config.ai };
    config.ai.enabled = false;
    try {
      const schema =
        "CREATE TABLE departments (id INTEGER PRIMARY KEY, name TEXT);\nCREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, department_id INTEGER, salary INTEGER);";

      const gen = await runSqlAssistant({
        mode: "generate",
        prompt: "average salary per department",
        schema,
      });
      expect(gen.sql).toContain("JOIN");
      expect(gen.tablesUsed).toContain("departments");

      const exp = await runSqlAssistant({
        mode: "optimize",
        sql: "SELECT * FROM employees CROSS JOIN departments ORDER BY salary DESC",
        schema,
      });
      expect(exp.joinFeedback.some((f) => f.toLowerCase().includes("cartesian"))).toBe(true);
      expect(exp.optimizationTips.some((t) => t.includes("SELECT *"))).toBe(true);
    } finally {
      Object.assign(config.ai, prev);
    }
  });

  it("#22 Test Failure Diagnoser keeps hidden test expected output safe", async () => {
    const prev = { ...config.ai };
    config.ai.enabled = false;
    try {
      const res = await diagnoseTestFailure({
        problemTitle: "Two Sum",
        problemDescription: "Return indices of two numbers summing to target.",
        functionName: "twoSum",
        language: "javascript",
        code: "function twoSum(nums, target) { return []; }",
        testCase: {
          index: 4,
          isHidden: true,
          input: "[3,3], 6",
          actual: "[]",
        },
      });
      expect(res.spoilerSafe).toBe(true);
      expect(res.dryRunSteps.length).toBeGreaterThanOrEqual(2);
      expect(res.expectedVsActual.toLowerCase()).toContain("hidden");
    } finally {
      Object.assign(config.ai, prev);
    }
  });

  it("#23 Study Roadmap detects weak skill tags and links real SkillGauge problems", async () => {
    const prev = { ...config.ai };
    config.ai.enabled = false;
    try {
      const input = {
        goal: "Prepare for backend interviews",
        hoursPerWeek: 7,
        practiceHistory: [
          {
            problemId: "two-sum",
            title: "Two Sum",
            difficulty: "EASY" as const,
            topics: ["Arrays", "Hash Map"],
            attempts: 1,
            bestRatio: 1,
            solved: true,
          },
          {
            problemId: "climbing-stairs",
            title: "Climbing Stairs",
            difficulty: "EASY" as const,
            topics: ["Dynamic Programming"],
            attempts: 4,
            bestRatio: 0.25,
            solved: false,
          },
        ],
        examHistory: [
          {
            technology: "sql",
            technologyLabel: "SQL",
            topics: ["Joins"],
            scorePercent: 45,
            passed: false,
            answeredCount: 10,
          },
        ],
        competitionHistory: [],
        availableProblems: [
          { id: "house-robber", title: "House Robber", difficulty: "MEDIUM" as const, topics: ["Dynamic Programming"] },
          { id: "coin-change", title: "Coin Change", difficulty: "MEDIUM" as const, topics: ["Dynamic Programming"] },
        ],
        availableExams: [{ id: "sql", label: "SQL" }],
      };

      const signals = computeTagSignals(input);
      expect(signals.weakTags[0]?.tag).toBe("Dynamic Programming");
      expect(signals.weakTags.some((t) => t.tag === "SQL")).toBe(true);

      const roadmap = await generateStudyRoadmap(input);
      expect(roadmap.weeklyPlan).toHaveLength(7);
      expect(roadmap.weeklyPlan.some((d) => d.tasks.some((t) => t.targetId === "house-robber"))).toBe(true);
    } finally {
      Object.assign(config.ai, prev);
    }
  });

  it("exposes /api/v1/ai-learning endpoints and validates requests", async () => {
    const statusRes = await request(app).get("/api/v1/ai-learning/status");
    expect(statusRes.status).toBe(200);
    expect(statusRes.body.success).toBe(true);
    expect(statusRes.body.data).toHaveProperty("provider");

    const badTranslate = await request(app).post("/api/v1/ai-learning/translate").send({
      sourceLanguage: "python",
      targetLanguage: "python",
      code: "print(1)",
    });
    expect(badTranslate.status).toBe(422);

    const tutorRes = await request(app).post("/api/v1/ai-learning/tutor").send({
      problemTitle: "Valid Parentheses",
      problemDescription: "Check balanced brackets.",
      language: "javascript",
      code: "function isValid(s) {}",
      topics: ["Stack"],
      hintLevel: 1,
      history: [],
      userMessage: "Where should I start?",
    });
    expect(tutorRes.status).toBe(200);
    expect(tutorRes.body.data).toHaveProperty("guidingQuestion");

    const debugRes = await request(app).post("/api/v1/ai-learning/debug").send({
      language: "python",
      code: "print(items[10])",
      errorMessage: "IndexError: list index out of range",
    });
    expect(debugRes.status).toBe(200);
    expect(debugRes.body.data).toHaveProperty("errorType");
  });
});
