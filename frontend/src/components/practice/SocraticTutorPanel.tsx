"use client";

import { useState } from "react";
import { Loader2, MessageSquareText, RotateCcw, Send, ShieldCheck, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  AI_PROVIDER_LABELS,
  learningAiApi,
  type PracticeAiLanguage,
  type SocraticTutorResponse,
  type TutorMessage,
} from "@/lib/api/learningAi";
import type { PracticeProblem } from "@/lib/practice/types";
import { cn } from "@/lib/utils";

const LEVEL_META = [
  { level: 1, label: "Gentle" },
  { level: 2, label: "Pattern" },
  { level: 3, label: "Strategy" },
  { level: 4, label: "Strong nudge" },
] as const;

const QUICK_PROMPTS = [
  "Where should I start without spoiling the answer?",
  "Can you nudge me on my current code?",
  "What edge cases should I think about?",
];

interface ChatEntry {
  id: string;
  role: "user" | "assistant";
  text: string;
  meta?: SocraticTutorResponse;
}

export function SocraticTutorPanel({
  problem,
  language,
  code,
}: {
  problem: PracticeProblem;
  language: PracticeAiLanguage;
  code: string;
}) {
  const [hintLevel, setHintLevel] = useState(1);
  const [entries, setEntries] = useState<ChatEntry[]>([]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async (rawMessage?: string) => {
    const message = (rawMessage ?? draft).trim();
    if (!message || loading) return;

    const history: TutorMessage[] = entries.slice(-10).map((e) => ({
      role: e.role,
      content: e.role === "assistant" && e.meta
        ? `${e.meta.reply} Question: ${e.meta.guidingQuestion}`
        : e.text,
    }));

    const userEntry: ChatEntry = {
      id: `u-${Date.now()}`,
      role: "user",
      text: message,
    };

    setEntries((prev) => [...prev, userEntry]);
    if (!rawMessage) setDraft("");
    setLoading(true);

    try {
      const response = await learningAiApi.tutor({
        problemTitle: problem.title,
        problemDescription: problem.description,
        language,
        code,
        topics: problem.topics,
        constraints: problem.constraints,
        hintLevel,
        history,
        userMessage: message,
      });

      setEntries((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: response.reply,
          meta: response,
        },
      ]);
    } catch {
      toast.error("Could not reach the Socratic AI Tutor. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetChat = () => {
    setEntries([]);
    setHintLevel(1);
    setDraft("");
  };

  return (
    <div className="flex h-full min-h-[380px] flex-col gap-4">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2 rounded-xl border border-primary-200/70 bg-primary-50/40 p-3.5 dark:border-primary-900/50 dark:bg-primary-950/20">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-600 text-white">
            <MessageSquareText className="size-4" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <h3 className="text-sm font-semibold text-foreground">Socratic AI Hint Tutor</h3>
              <Badge tone="green" size="sm">
                <ShieldCheck className="size-3" />
                No Spoilers
              </Badge>
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Multi-turn coaching that asks guiding questions instead of giving away the answer.
            </p>
          </div>
        </div>
        {entries.length > 0 && (
          <Button variant="ghost" size="sm" onClick={resetChat}>
            <RotateCcw className="size-3.5" />
            Reset
          </Button>
        )}
      </div>

      {/* Hint strength stepper */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-medium text-muted-foreground">
          <span>Nudge strength</span>
          <span>Level {hintLevel} of 4</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {LEVEL_META.map((item) => {
            const active = hintLevel === item.level;
            return (
              <button
                key={item.level}
                type="button"
                onClick={() => setHintLevel(item.level)}
                className={cn(
                  "rounded-lg border px-2 py-1.5 text-[11px] font-medium transition-colors",
                  active
                    ? "border-primary-600 bg-primary-600 text-white"
                    : "border-border bg-muted/30 text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {item.level}. {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Messages */}
      <div className="thin-scrollbar flex-1 space-y-3 overflow-y-auto rounded-xl border border-border bg-muted/15 p-3">
        {entries.length === 0 ? (
          <div className="flex h-full min-h-[160px] flex-col items-center justify-center gap-3 text-center">
            <Sparkles className="size-5 text-primary-600" />
            <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
              Tell me what you&apos;ve tried or pick a starter prompt. I&apos;ll give you a Level{" "}
              {hintLevel} nudge without leaking the full solution.
            </p>
            <div className="flex flex-wrap justify-center gap-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void sendMessage(prompt)}
                  className="rounded-full border border-border bg-card px-3 py-1 text-[11px] font-medium text-foreground transition-colors hover:border-primary-400 hover:bg-primary-50/50 dark:hover:bg-primary-950/30"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          entries.map((entry) => (
            <div
              key={entry.id}
              className={cn(
                "flex",
                entry.role === "user" ? "justify-end" : "justify-start",
              )}
            >
              <div
                className={cn(
                  "max-w-[92%] space-y-2 rounded-xl px-3.5 py-2.5 text-xs leading-relaxed",
                  entry.role === "user"
                    ? "bg-primary-600 text-white"
                    : "border border-border bg-card text-foreground",
                )}
              >
                <p className="whitespace-pre-wrap">{entry.text}</p>

                {entry.meta && (
                  <div className="space-y-2 border-t border-border pt-2">
                    <div className="rounded-lg bg-amber-50/70 px-2.5 py-1.5 text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
                      <span className="font-semibold">Think about: </span>
                      {entry.meta.guidingQuestion}
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      <span className="font-semibold text-foreground">Next step: </span>
                      {entry.meta.suggestedNextStep}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge tone={entry.meta.provider === "heuristic" ? "gray" : "indigo"} size="sm">
                        {AI_PROVIDER_LABELS[entry.meta.provider]}
                      </Badge>
                      <Badge tone="gray" size="sm">
                        Level {entry.meta.hintLevel}
                      </Badge>
                      {entry.meta.spoilerGuardApplied && (
                        <Badge tone="green" size="sm">
                          <ShieldCheck className="size-3" />
                          Spoiler Guard
                        </Badge>
                      )}
                      {entry.meta.conceptsToThinkAbout.map((concept) => (
                        <Badge key={concept} tone="blue" size="sm">
                          {concept}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Loader2 className="size-3.5 animate-spin text-primary-600" />
            Crafting your next Socratic nudge…
          </div>
        )}
      </div>

      {/* Composer */}
      <form
        className="flex items-end gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          void sendMessage();
        }}
      >
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void sendMessage();
            }
          }}
          rows={2}
          placeholder="Ask where you're stuck (e.g. 'My loop skips the last element')…"
          className="min-h-[44px] flex-1 resize-none rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary-500 focus:outline-none"
        />
        <Button type="submit" size="sm" loading={loading} disabled={!draft.trim() || loading}>
          <Send className="size-3.5" />
          Ask
        </Button>
      </form>
    </div>
  );
}
