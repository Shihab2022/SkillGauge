import axios from "axios";
import config from "../config";

export type LlmProviderName = "gemini" | "openai";

export interface LlmMessage {
  role: "user" | "assistant";
  content: string;
}

export interface LlmTextRequest {
  systemPrompt: string;
  userPrompt: string;
  /** Optional prior conversation turns for multi-turn tutors/assistants. */
  history?: LlmMessage[];
  temperature?: number;
  maxTokens?: number;
  timeoutMs?: number;
  jsonMode?: boolean;
  /** Optional base64 image payload (without data URL prefix) for multimodal vision requests. */
  imageBase64?: string;
  imageMime?: string;
}

export interface LlmTextResponse {
  text: string;
  provider: LlmProviderName;
}

const GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta";
const RETRYABLE_MODEL_STATUSES = new Set([404, 503]);

function getCandidateModels(): string[] {
  const raw = [config.ai.model, ...(config.ai.fallback_models ?? [])];
  const models: string[] = [];
  for (const entry of raw) {
    if (typeof entry !== "string") continue;
    for (const part of entry.split(",")) {
      const trimmed = part.trim();
      if (trimmed && !models.includes(trimmed)) {
        models.push(trimmed);
      }
    }
  }
  return models;
}

function sanitizeErrorMessage(raw: string, apiKey?: string | null): string {
  let msg = raw;
  if (apiKey && apiKey.length >= 6) {
    msg = msg.split(apiKey).join("[REDACTED]");
  }
  msg = msg
    .replace(/AIza[A-Za-z0-9_-]+/g, "[REDACTED]")
    .replace(/AQ\.[A-Za-z0-9._-]+/g, "[REDACTED]")
    .replace(/sk-[A-Za-z0-9_-]+/g, "[REDACTED]")
    .replace(/(key=)[^&\s"']+/gi, "$1[REDACTED]")
    .replace(/(Bearer\s+)\S+/gi, "$1[REDACTED]")
    .replace(/(x-goog-api-key["']?\s*[:=]\s*["']?)\S+/gi, "$1[REDACTED]")
    .replace(/\s+/g, " ")
    .trim();
  return msg.length > 300 ? `${msg.slice(0, 297)}...` : msg;
}

function extractLlmErrorInfo(
  error: unknown,
  apiKey?: string | null,
): { status?: number; code?: string; message: string } {
  const errObj = error as {
    response?: {
      status?: unknown;
      data?: { error?: { message?: unknown }; message?: unknown };
    };
    code?: unknown;
    message?: unknown;
  } | null;

  const status =
    typeof errObj?.response?.status === "number" ? errObj.response.status : undefined;
  const code = typeof errObj?.code === "string" ? errObj.code : undefined;

  const apiMessage =
    typeof errObj?.response?.data?.error?.message === "string"
      ? errObj.response.data.error.message
      : typeof errObj?.response?.data?.message === "string"
        ? errObj.response.data.message
        : typeof errObj?.message === "string"
          ? errObj.message
          : error instanceof Error
            ? error.message
            : String(error);

  return {
    status,
    code,
    message: sanitizeErrorMessage(apiMessage || "Unknown LLM error", apiKey),
  };
}

/** Strips optional ```json ... ``` fences from model responses before JSON.parse. */
export function parseJsonFromModelText<T = Record<string, unknown>>(raw: string): T | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const fenced = trimmed.match(/^```(?:json)?\s*\r?\n?([\s\S]*?)\r?\n?```$/i);
  const candidate = (fenced?.[1] ?? trimmed).trim();
  try {
    return JSON.parse(candidate) as T;
  } catch {
    const start = candidate.indexOf("{");
    const end = candidate.lastIndexOf("}");
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(candidate.slice(start, end + 1)) as T;
      } catch {
        return null;
      }
    }
    return null;
  }
}

function normalizeHistory(history?: LlmMessage[]): LlmMessage[] {
  if (!Array.isArray(history) || history.length === 0) return [];
  const cleaned = history
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim().length > 0)
    .map((m) => ({ role: m.role, content: m.content.trim() }));
  // Gemini requires conversation contents to start with a user turn.
  const firstUser = cleaned.findIndex((m) => m.role === "user");
  if (firstUser < 0) return [];
  const merged: LlmMessage[] = [];
  for (const item of cleaned.slice(firstUser)) {
    const prev = merged[merged.length - 1];
    if (prev && prev.role === item.role) {
      prev.content = `${prev.content}\n\n${item.content}`;
    } else {
      merged.push({ ...item });
    }
  }
  return merged;
}

async function callGemini(req: LlmTextRequest, model: string): Promise<string | null> {
  if (!config.ai.api_key) return null;
  const userParts: Array<Record<string, unknown>> = [{ text: req.userPrompt }];
  if (req.imageBase64) {
    userParts.push({
      inlineData: {
        mimeType: req.imageMime || "image/jpeg",
        data: req.imageBase64,
      },
    });
  }

  const contents: Array<{ role: "user" | "model"; parts: Array<Record<string, unknown>> }> = [];
  for (const turn of normalizeHistory(req.history)) {
    contents.push({
      role: turn.role === "assistant" ? "model" : "user",
      parts: [{ text: turn.content }],
    });
  }
  const last = contents[contents.length - 1];
  if (last && last.role === "user") {
    last.parts.push(...userParts);
  } else {
    contents.push({ role: "user", parts: userParts });
  }

  const generationConfig: Record<string, unknown> = {
    temperature: req.temperature ?? 0.2,
  };
  if (req.maxTokens) generationConfig.maxOutputTokens = req.maxTokens;
  if (req.jsonMode) generationConfig.responseMimeType = "application/json";

  const url = `${GEMINI_BASE_URL}/models/${encodeURIComponent(model)}:generateContent`;
  const response = await axios.post(
    url,
    {
      systemInstruction: { parts: [{ text: req.systemPrompt }] },
      contents,
      generationConfig,
    },
    {
      timeout: req.timeoutMs ?? config.ai.timeout_ms,
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": config.ai.api_key,
      },
    },
  );

  const responseParts = response.data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(responseParts)) return null;
  const text = responseParts
    .map((part: { text?: unknown }) => (typeof part?.text === "string" ? part.text : ""))
    .join("")
    .trim();
  return text || null;
}

async function callOpenAiCompatible(req: LlmTextRequest, model: string): Promise<string | null> {
  if (!config.ai.api_key) return null;
  const userContent: unknown = req.imageBase64
    ? [
        { type: "text", text: req.userPrompt },
        {
          type: "image_url",
          image_url: {
            url: `data:${req.imageMime || "image/jpeg"};base64,${req.imageBase64}`,
          },
        },
      ]
    : req.userPrompt;

  const messages: Array<{ role: "system" | "user" | "assistant"; content: unknown }> = [
    { role: "system", content: req.systemPrompt },
    ...normalizeHistory(req.history).map((turn) => ({
      role: turn.role,
      content: turn.content,
    })),
    { role: "user", content: userContent },
  ];

  const body: Record<string, unknown> = {
    model,
    temperature: req.temperature ?? 0.2,
    messages,
  };
  if (req.maxTokens) body.max_tokens = req.maxTokens;
  if (req.jsonMode) body.response_format = { type: "json_object" };

  const response = await axios.post(`${config.ai.base_url}/chat/completions`, body, {
    timeout: req.timeoutMs ?? config.ai.timeout_ms,
    headers: {
      Authorization: `Bearer ${config.ai.api_key}`,
      "Content-Type": "application/json",
    },
  });

  const content = response.data?.choices?.[0]?.message?.content;
  return typeof content === "string" && content.trim() ? content.trim() : null;
}

/**
 * Calls the configured LLM provider (Gemini native API or OpenAI-compatible chat completions).
 * Returns `null` on disabled config, network error, or quota failure so callers can fall back.
 */
export async function callLlmText(req: LlmTextRequest): Promise<LlmTextResponse | null> {
  if (!config.ai.enabled || !config.ai.api_key) return null;
  const provider = config.ai.provider;
  const models = getCandidateModels();
  if (models.length === 0) return null;

  for (let i = 0; i < models.length; i++) {
    const model = models[i]!;
    const hasFallback = i < models.length - 1;
    try {
      const text =
        provider === "gemini"
          ? await callGemini(req, model)
          : await callOpenAiCompatible(req, model);
      if (!text) return null;
      return { text, provider };
    } catch (error) {
      const errorInfo = extractLlmErrorInfo(error, config.ai.api_key);
      const shouldRetry =
        hasFallback &&
        errorInfo.status !== undefined &&
        RETRYABLE_MODEL_STATUSES.has(errorInfo.status);
      const nextModel = shouldRetry ? models[i + 1] : undefined;

      console.warn(
        JSON.stringify({
          level: "warn",
          msg: "llm.request_failed",
          provider,
          model,
          status: errorInfo.status ?? null,
          ...(errorInfo.code ? { code: errorInfo.code } : {}),
          message: errorInfo.message,
          ...(nextModel ? { nextModel } : {}),
        }),
      );

      if (!shouldRetry) return null;
    }
  }

  return null;
}

/** Calls the configured LLM in JSON mode and parses the returned object safely. */
export async function callLlmJson<T = Record<string, unknown>>(
  req: Omit<LlmTextRequest, "jsonMode">,
): Promise<{ data: T; provider: LlmProviderName } | null> {
  const res = await callLlmText({ ...req, jsonMode: true });
  if (!res) return null;
  const parsed = parseJsonFromModelText<T>(res.text);
  if (!parsed) return null;
  return { data: parsed, provider: res.provider };
}
