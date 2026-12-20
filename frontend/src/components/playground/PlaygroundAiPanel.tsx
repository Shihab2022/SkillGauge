"use client";

import { useState } from "react";
import { ArrowRightLeft, Bug, Database, Loader2, Sparkles, Wand2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SelectField } from "@/components/ui/Select";
import { CodeBlock } from "@/components/practice/CodeBlock";
import { AiErrorDebuggerPanel } from "@/components/ai/AiErrorDebuggerPanel";
import {
  AI_PROVIDER_LABELS,
  learningAiApi,
  type DebugErrorResponse,
  type SqlAssistantResponse,
  type TranslateCodeResponse,
} from "@/lib/api/learningAi";
import { PLAYGROUND_LANGUAGES, playgroundLanguage } from "@/lib/playground/languages";
import { runSql } from "@/lib/playground/runner";
import type { PlaygroundLanguage, RunResult } from "@/lib/playground/types";
import { cn } from "@/lib/utils";

/** Default schema seeded by `public/playground/sql-worker.js`. */
export const DEFAULT_SQLITE_SCHEMA = `CREATE TABLE departments (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL
);

CREATE TABLE employees (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  department_id INTEGER NOT NULL REFERENCES departments(id),
  role TEXT NOT NULL,
  salary INTEGER NOT NULL,
  hired_on TEXT NOT NULL
);`;

export type PlaygroundAiTool = "debug" | "translate" | "sql";

async function inspectLiveSqliteSchemaAndPlan(sql: string, mode: "generate" | "explain" | "optimize") {
  let schema = DEFAULT_SQLITE_SCHEMA;
  let queryPlan = "";

  try {
    const schemaRun = await runSql({
      code: "SELECT sql FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND sql IS NOT NULL;",
    });
    const rows = schemaRun.tables?.[0]?.rows;
    if (rows && rows.length > 0) {
      schema = rows.map((r) => `${r[0]};`).join("\n\n");
    }
  } catch {
    // Fallback to seeded demo schema if worker isn't ready
  }

  if (mode !== "generate" && sql.trim()) {
    const firstSelect = sql
      .split(";")
      .map((s) => s.trim())
      .find((s) => /^\s*(SELECT|WITH)\b/i.test(s));
    if (firstSelect) {
      try {
        const planRun = await runSql({ code: `EXPLAIN QUERY PLAN ${firstSelect};` });
        const table = planRun.tables?.[0];
        if (table && table.rows.length > 0) {
          queryPlan = table.rows.map((r) => r.join(" | ")).join("\n");
        }
      } catch {
        // Ignore EXPLAIN errors when the user's SQL itself has a syntax error
      }
    }
  }

  return { schema, queryPlan };
}

export function PlaygroundAiPanel({
  activeTool,
  onToolChange,
  language,
  code,
  result,
  debugReport,
  debugLoading,
  debugError,
  onDebug,
  onApplyCode,
  onOpenTranslated,
}: {
  activeTool: PlaygroundAiTool;
  onToolChange: (tool: PlaygroundAiTool) => void;
  language: PlaygroundLanguage;
  code: string;
  result: RunResult | null;
  debugReport: DebugErrorResponse | null;
  debugLoading: boolean;
  debugError: string | null;
  onDebug: () => void;
  onApplyCode: (nextCode: string) => void;
  onOpenTranslated: (targetLanguage: PlaygroundLanguage, translatedCode: string) => void;
}) {
  const [targetLanguage, setTargetLanguage] = useState<PlaygroundLanguage>(
    language === "python" ? "javascript" : "python",
  );
  const [translateResult, setTranslateResult] = useState<TranslateCodeResponse | null>(null);
  const [translateLoading, setTranslateLoading] = useState(false);

  const [sqlMode, setSqlMode] = useState<"generate" | "explain" | "optimize">("generate");
  const [sqlPrompt, setSqlPrompt] = useState("");
  const [sqlResult, setSqlResult] = useState<SqlAssistantResponse | null>(null);
  const [sqlLoading, setSqlLoading] = useState(false);

  const targetOptions = PLAYGROUND_LANGUAGES.filter((l) => l.value !== language).map((l) => ({
    value: l.value,
    label: l.label,
  }));

  const effectiveTarget =
    targetLanguage === language
      ? (targetOptions[0]?.value as PlaygroundLanguage)
      : targetLanguage;

  const hasSourceError = Boolean(
    result && (result.status !== "success" || result.error || result.logs.some((l) => l.level === "error")),
  );

  const handleTranslate = async () => {
    if (!code.trim() || translateLoading) return;
    setTranslateLoading(true);
    try {
      const res = await learningAiApi.translate({
        sourceLanguage: language,
        targetLanguage: effectiveTarget,
        code,
      });
      setTranslateResult(res);
    } catch {
      toast.error("Could not translate code right now.");
    } finally {
      setTranslateLoading(false);
    }
  };

  const handleSqlAssist = async () => {
    if (sqlLoading) return;
    if (sqlMode === "generate" && !sqlPrompt.trim()) {
      toast.info("Describe the SQL query you want to build.");
      return;
    }
    if (sqlMode !== "generate" && !code.trim()) {
      toast.info("Write a SQL query in the editor first.");
      return;
    }
    setSqlLoading(true);
    try {
      const { schema, queryPlan } = await inspectLiveSqliteSchemaAndPlan(code, sqlMode);
      const res = await learningAiApi.sql({
        mode: sqlMode,
        prompt: sqlMode === "generate" ? sqlPrompt.trim() : undefined,
        sql: sqlMode === "generate" ? undefined : code,
        schema,
        queryPlan: queryPlan || undefined,
      });
      setSqlResult(res);
    } catch {
      toast.error("Could not run SQL AI assistant right now.");
    } finally {
      setSqlLoading(false);
    }
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-card">
      {/* Sub-navigation */}
      <div className="flex shrink-0 items-center gap-1 border-b border-border bg-muted/20 px-3 py-2">
        {(
          [
            { id: "debug", label: "Error Debugger", icon: Bug },
            { id: "translate", label: "Translator", icon: ArrowRightLeft },
            { id: "sql", label: "SQL AI", icon: Database },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = activeTool === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onToolChange(item.id)}
              className={cn(
                "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
                active
                  ? "bg-primary-600 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon className="size-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto p-4">
        {activeTool === "debug" && (
          <AiErrorDebuggerPanel
            report={debugReport}
            loading={debugLoading}
            error={debugError}
            hasSourceError={hasSourceError}
            onDebug={onDebug}
            onApplyFix={onApplyCode}
          />
        )}

        {activeTool === "translate" && (
          <div className="space-y-4">
            <div className="rounded-xl border border-border bg-muted/20 p-3.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <ArrowRightLeft className="size-4 text-primary-600" />
                AI Multi-Language Code Translator
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Convert your current{" "}
                <span className="font-medium text-foreground">{playgroundLanguage(language).label}</span>{" "}
                snippet across any of SkillGauge&apos;s 10 playground languages.
              </p>

              <div className="mt-3 flex flex-wrap items-end gap-2">
                <div className="min-w-[160px] flex-1">
                  <SelectField
                    id="translate-target-language"
                    label="Target language"
                    value={effectiveTarget}
                    onValueChange={(val) => setTargetLanguage(val as PlaygroundLanguage)}
                    options={targetOptions}
                  />
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => void handleTranslate()}
                  loading={translateLoading}
                  disabled={!code.trim() || translateLoading}
                >
                  {!translateLoading && <Sparkles className="size-3.5" />}
                  Translate
                </Button>
              </div>
            </div>

            {translateLoading && !translateResult && (
              <div className="flex items-center gap-2 py-8 text-xs text-muted-foreground">
                <Loader2 className="size-4 animate-spin text-primary-600" />
                Converting to {playgroundLanguage(effectiveTarget).label}…
              </div>
            )}

            {translateResult && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge tone={translateResult.provider === "heuristic" ? "gray" : "indigo"} size="sm">
                    <Sparkles className="size-3" />
                    {AI_PROVIDER_LABELS[translateResult.provider]}
                  </Badge>
                  <Badge tone="blue" size="sm">
                    {playgroundLanguage(translateResult.sourceLanguage).shortLabel} →{" "}
                    {playgroundLanguage(translateResult.targetLanguage).shortLabel}
                  </Badge>
                </div>

                <CodeBlock
                  code={translateResult.translatedCode}
                  label={playgroundLanguage(translateResult.targetLanguage).fileName}
                  tone="indigo"
                  trailing={
                    <button
                      type="button"
                      onClick={() =>
                        onOpenTranslated(
                          translateResult.targetLanguage,
                          translateResult.translatedCode,
                        )
                      }
                      className="rounded-md bg-primary-600 px-2 py-0.5 text-[11px] font-medium text-white transition-colors hover:bg-primary-700"
                    >
                      Open in {playgroundLanguage(translateResult.targetLanguage).shortLabel} tab
                    </button>
                  }
                />

                {translateResult.idiomsChanged.length > 0 && (
                  <div className="rounded-lg border border-border bg-muted/20 p-3 text-xs">
                    <p className="font-semibold text-foreground">Idioms &amp; notes</p>
                    <ul className="mt-1.5 space-y-1 text-muted-foreground">
                      {[...translateResult.idiomsChanged, ...translateResult.notes].map((n, i) => (
                        <li key={i} className="flex gap-1.5">
                          <span className="text-primary-600">•</span>
                          <span>{n}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {translateResult.caveats.length > 0 && (
                  <div className="rounded-lg border border-amber-200/70 bg-amber-50/40 p-3 text-xs text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-amber-200">
                    <p className="font-semibold">Things to double-check</p>
                    <ul className="mt-1 space-y-1">
                      {translateResult.caveats.map((c, i) => (
                        <li key={i} className="flex gap-1.5">
                          <span>•</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTool === "sql" && (
          <div className="space-y-4">
            <div className="rounded-xl border border-border bg-muted/20 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Database className="size-4 text-emerald-600" />
                  AI SQL Query Builder &amp; Explainer
                </div>
                <Badge tone="green" size="sm">SQLite WASM</Badge>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Uses the live schema from your in-browser SQLite database (including any tables you
                CREATE) plus automatic <code className="font-mono">EXPLAIN QUERY PLAN</code> feedback.
              </p>

              <div className="mt-3 flex gap-1.5">
                {(
                  [
                    { id: "generate", label: "Text → SQL" },
                    { id: "explain", label: "Explain query" },
                    { id: "optimize", label: "Optimize JOINs" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSqlMode(item.id)}
                    className={cn(
                      "rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors",
                      sqlMode === item.id
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-border bg-card text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {sqlMode === "generate" && (
                <textarea
                  value={sqlPrompt}
                  onChange={(e) => setSqlPrompt(e.target.value)}
                  rows={2}
                  placeholder="e.g. Top 3 highest-paid employees in each department with department city"
                  className="mt-3 w-full resize-none rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-emerald-500 focus:outline-none"
                />
              )}

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-muted-foreground">
                  {sqlMode === "generate"
                    ? "Generates valid SQLite 3 from your prompt."
                    : "Inspects the SQL currently in your editor."}
                </span>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => void handleSqlAssist()}
                  loading={sqlLoading}
                  disabled={sqlLoading}
                >
                  {!sqlLoading && <Wand2 className="size-3.5" />}
                  {sqlMode === "generate" ? "Build SQL" : sqlMode === "explain" ? "Explain" : "Analyze & Optimize"}
                </Button>
              </div>
            </div>

            {sqlResult && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge tone={sqlResult.provider === "heuristic" ? "gray" : "indigo"} size="sm">
                    <Sparkles className="size-3" />
                    {AI_PROVIDER_LABELS[sqlResult.provider]}
                  </Badge>
                  {sqlResult.tablesUsed.map((table) => (
                    <Badge key={table} tone="green" size="sm">
                      {table}
                    </Badge>
                  ))}
                </div>

                {sqlResult.sql && (
                  <CodeBlock
                    code={sqlResult.sql}
                    label="SQLite Query"
                    tone="indigo"
                    trailing={
                      <button
                        type="button"
                        onClick={() => onOpenTranslated("sql", sqlResult.sql)}
                        className="rounded-md bg-emerald-600 px-2 py-0.5 text-[11px] font-medium text-white transition-colors hover:bg-emerald-700"
                      >
                        Load in SQL tab
                      </button>
                    }
                  />
                )}

                <div className="space-y-2 rounded-xl border border-border bg-card p-3 text-xs">
                  <p className="font-semibold text-foreground">Explanation</p>
                  <p className="leading-relaxed text-muted-foreground">{sqlResult.explanation}</p>
                  <p className="pt-1 font-semibold text-foreground">Query Plan Summary</p>
                  <p className="font-mono text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {sqlResult.queryPlanSummary}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-border bg-muted/20 p-3 text-xs">
                    <p className="font-semibold text-foreground">JOIN Feedback</p>
                    <ul className="mt-1.5 space-y-1 text-muted-foreground">
                      {sqlResult.joinFeedback.map((item, idx) => (
                        <li key={idx} className="flex gap-1.5">
                          <span className="text-emerald-600">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-border bg-muted/20 p-3 text-xs">
                    <p className="font-semibold text-foreground">Optimization Tips</p>
                    <ul className="mt-1.5 space-y-1 text-muted-foreground">
                      {sqlResult.optimizationTips.map((item, idx) => (
                        <li key={idx} className="flex gap-1.5">
                          <span className="text-primary-600">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {sqlResult.indexesSuggested.length > 0 && (
                  <CodeBlock
                    code={sqlResult.indexesSuggested.join("\n")}
                    label="Suggested Indexes"
                  />
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
