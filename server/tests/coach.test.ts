import axios from "axios";
import request from "supertest";
import { afterEach, describe, expect, it, vi } from "vitest";
import app from "../src/app";
import config from "../src/config";
import { parseJsonFromModelText } from "../src/lib/llm";
import { analyzeCodeHeuristically, analyzeCodeWithCoach } from "../src/modules/coach/coach.service";

describe("LLM JSON parser", () => {
  it("parses plain and fenced JSON payloads", () => {
    expect(parseJsonFromModelText<{ a: number }>('{"a": 1}')).toEqual({ a: 1 });
    expect(parseJsonFromModelText<{ ok: boolean }>("```json\n{\"ok\":true}\n```")).toEqual({ ok: true });
    expect(parseJsonFromModelText("not json at all")).toBeNull();
  });
});

describe("AI Code Coach & Big-O Profiler", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("estimates O(n^2) time and flags smells in nested loops", () => {
    const report = analyzeCodeHeuristically({
      problemTitle: "Two Sum",
      problemDescription: "Return indices of two numbers adding to target.",
      language: "javascript",
      code: [
        "function twoSum(nums, target) {",
        "  var res = [];",
        "  for (let i = 0; i < nums.length; i++) {",
        "    for (let j = i + 1; j < nums.length; j++) {",
        "      console.log(i, j);",
        "      if (nums[i] + nums[j] === target) return [i, j];",
        "    }",
        "  }",
        "  return res;",
        "}",
      ].join("\n"),
    });

    expect(report.provider).toBe("heuristic");
    expect(report.timeComplexity).toBe("O(n^2)");
    expect(report.codeSmells.some((s) => s.includes("nested iteration"))).toBe(true);
    expect(report.codeSmells.some((s) => s.includes("var"))).toBe(true);
  });

  it("calls Gemini native API when provider is gemini and falls back on network failure", async () => {
    const prev = { ...config.ai };
    config.ai.enabled = true;
    config.ai.provider = "gemini";
    config.ai.api_key = "AIzaTestKey123";
    config.ai.model = "gemini-2.5-flash";

    const postSpy = vi.spyOn(axios, "post").mockResolvedValueOnce({
      data: {
        candidates: [
          {
            content: {
              parts: [
                {
                  text: JSON.stringify({
                    timeComplexity: "O(n)",
                    spaceComplexity: "O(n)",
                    complexityExplanation: "Single pass with a hash map lookup.",
                    optimalTimeComplexity: "O(n)",
                    optimalSpaceComplexity: "O(n)",
                    readinessScore: 92,
                    strengths: ["Optimal linear time using Map."],
                    codeSmells: ["None"],
                    edgeCases: ["Empty array input"],
                    refactoringTips: ["Use early return when found."],
                    refactoredCode: "function twoSum(nums, target) { return []; }",
                  }),
                },
              ],
            },
          },
        ],
      },
    } as never);

    try {
      const geminiReport = await analyzeCodeWithCoach({
        problemTitle: "Two Sum",
        problemDescription: "Find pair adding to target.",
        language: "javascript",
        code: "function twoSum(nums, target) { const seen = new Map(); return []; }",
      });

      expect(geminiReport.provider).toBe("gemini");
      expect(geminiReport.timeComplexity).toBe("O(n)");
      expect(geminiReport.readinessScore).toBe(92);
      expect(postSpy).toHaveBeenCalledWith(
        expect.stringContaining("generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"),
        expect.any(Object),
        expect.objectContaining({
          headers: expect.objectContaining({ "x-goog-api-key": "AIzaTestKey123" }),
        }),
      );

      postSpy.mockRejectedValueOnce(new Error("network down"));
      const fallbackReport = await analyzeCodeWithCoach({
        problemTitle: "Two Sum",
        problemDescription: "Find pair adding to target.",
        language: "javascript",
        code: "function twoSum(nums, target) { const seen = new Map(); for (let i = 0; i < nums.length; i++) {} return []; }",
      });
      expect(fallbackReport.provider).toBe("heuristic");
      expect(fallbackReport.timeComplexity).toBe("O(n)");
    } finally {
      Object.assign(config.ai, prev);
    }
  });

  it("exposes POST /api/v1/code-coach/analyze and validates input", async () => {
    const validRes = await request(app)
      .post("/api/v1/code-coach/analyze")
      .send({
        problemTitle: "Contains Duplicate",
        problemDescription: "Return true if any value appears at least twice.",
        language: "python",
        code: "def containsDuplicate(nums):\n    seen = set()\n    for n in nums:\n        if n in seen:\n            return True\n        seen.add(n)\n    return False",
      });

    expect(validRes.status).toBe(200);
    expect(validRes.body.success).toBe(true);
    expect(validRes.body.data.timeComplexity).toBe("O(n)");
    expect(validRes.body.data.spaceComplexity).toBe("O(n)");

    const invalidRes = await request(app)
      .post("/api/v1/code-coach/analyze")
      .send({
        problemTitle: "Contains Duplicate",
        problemDescription: "Return true if duplicate.",
        language: "python",
        code: "",
      });

    expect(invalidRes.status).toBe(422);
  });
});
