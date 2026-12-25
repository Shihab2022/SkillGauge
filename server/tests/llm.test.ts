import axios from "axios";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import config from "../src/config";
import { callLlmText } from "../src/lib/llm";

function geminiOkResponse(text: string) {
  return {
    data: {
      candidates: [{ content: { parts: [{ text }] } }],
    },
  };
}

function httpError(status: number, message: string, code?: string) {
  return {
    isAxiosError: true,
    code,
    message: `Request failed with status code ${status}`,
    response: {
      status,
      data: {
        error: { message },
      },
    },
  };
}

describe("callLlmText logging and fallback chain", () => {
  const prevAi = { ...config.ai };

  beforeEach(() => {
    config.ai.enabled = true;
    config.ai.provider = "gemini";
    config.ai.api_key = "AQ.SecretTestKey123456";
    config.ai.model = "gemini-primary";
    config.ai.fallback_models = ["gemini-fallback"];
  });

  afterEach(() => {
    Object.assign(config.ai, prevAi);
    vi.restoreAllMocks();
  });

  it("retries with fallback model on HTTP 404 and logs structured warning", async () => {
    const postSpy = vi
      .spyOn(axios, "post")
      .mockRejectedValueOnce(httpError(404, "models/gemini-primary is not found"))
      .mockResolvedValueOnce(geminiOkResponse("hello from fallback") as never);
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    const res = await callLlmText({ systemPrompt: "sys", userPrompt: "hi" });

    expect(res).toEqual({ text: "hello from fallback", provider: "gemini" });
    expect(postSpy).toHaveBeenCalledTimes(2);
    expect(postSpy.mock.calls[0]?.[0]).toContain("/models/gemini-primary:generateContent");
    expect(postSpy.mock.calls[1]?.[0]).toContain("/models/gemini-fallback:generateContent");

    expect(warnSpy).toHaveBeenCalledTimes(1);
    const logged = JSON.parse(String(warnSpy.mock.calls[0]?.[0]));
    expect(logged).toMatchObject({
      level: "warn",
      msg: "llm.request_failed",
      provider: "gemini",
      model: "gemini-primary",
      status: 404,
      nextModel: "gemini-fallback",
    });
    expect(logged.message).toContain("models/gemini-primary is not found");
  });

  it("retries with fallback model from comma-separated config.ai.model on HTTP 503", async () => {
    config.ai.model = "gemini-primary, gemini-backup";
    config.ai.fallback_models = [];

    const postSpy = vi
      .spyOn(axios, "post")
      .mockRejectedValueOnce(httpError(503, "High demand"))
      .mockResolvedValueOnce(geminiOkResponse("recovered") as never);
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    const res = await callLlmText({ systemPrompt: "sys", userPrompt: "hi" });

    expect(res).toEqual({ text: "recovered", provider: "gemini" });
    expect(postSpy).toHaveBeenCalledTimes(2);
    expect(postSpy.mock.calls[1]?.[0]).toContain("/models/gemini-backup:generateContent");
    expect(warnSpy).toHaveBeenCalledTimes(1);
    const logged = JSON.parse(String(warnSpy.mock.calls[0]?.[0]));
    expect(logged.status).toBe(503);
    expect(logged.nextModel).toBe("gemini-backup");
  });

  it("does not retry fallback on non-404/503 errors and redacts secrets from logs", async () => {
    const secretUrlMsg =
      "Bad key AQ.SecretTestKey123456 AIzaFakeKey999 sk-openai12345 ?key=inlineSecret Bearer tok123";
    const postSpy = vi
      .spyOn(axios, "post")
      .mockRejectedValueOnce(httpError(401, secretUrlMsg));
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    const res = await callLlmText({ systemPrompt: "sys", userPrompt: "hi" });

    expect(res).toBeNull();
    expect(postSpy).toHaveBeenCalledTimes(1);
    expect(warnSpy).toHaveBeenCalledTimes(1);
    const rawLog = String(warnSpy.mock.calls[0]?.[0]);
    expect(rawLog).not.toContain("AQ.SecretTestKey123456");
    expect(rawLog).not.toContain("AIzaFakeKey999");
    expect(rawLog).not.toContain("sk-openai12345");
    expect(rawLog).not.toContain("inlineSecret");
    expect(rawLog).not.toContain("tok123");
    const logged = JSON.parse(rawLog);
    expect(logged.status).toBe(401);
    expect(logged.nextModel).toBeUndefined();
  });

  it("returns null after all fallback models fail", async () => {
    const postSpy = vi
      .spyOn(axios, "post")
      .mockRejectedValueOnce(httpError(404, "primary gone"))
      .mockRejectedValueOnce(httpError(503, "fallback busy"));
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    const res = await callLlmText({ systemPrompt: "sys", userPrompt: "hi" });

    expect(res).toBeNull();
    expect(postSpy).toHaveBeenCalledTimes(2);
    expect(warnSpy).toHaveBeenCalledTimes(2);
    const secondLog = JSON.parse(String(warnSpy.mock.calls[1]?.[0]));
    expect(secondLog).toMatchObject({
      model: "gemini-fallback",
      status: 503,
    });
    expect(secondLog.nextModel).toBeUndefined();
  });
});
