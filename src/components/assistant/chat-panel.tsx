"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import {
  Bot,
  Loader2,
  RefreshCw,
  RotateCcw,
  SendHorizontal,
  Sparkles,
  User,
} from "lucide-react";
import { RecommendedBatchCard } from "@/components/assistant/recommended-batch-card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/components/providers/language-provider";
import type { TranslationKey } from "@/i18n/dictionaries";
import { ApiError } from "@/lib/api";
import { apiFetchAuth } from "@/lib/token";
import type {
  ChatMessage,
  ChatResponse,
  RecommendedBatch,
} from "@/types/assistant";

const MAX_LENGTH = 1000;

const PROMPTS: TranslationKey[] = [
  "assistant.prompt1",
  "assistant.prompt2",
  "assistant.prompt3",
  "assistant.prompt4",
];

// the AI sometimes writes markdown: show it as clean plain text
function cleanReply(text: string): string {
  return text
    .replace(/\*\*/g, "")
    .replace(/^\s*[*-]\s+/gm, "• ")
    .trim();
}

function AssistantAvatar(): React.JSX.Element {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
      <Bot className="size-4" />
    </span>
  );
}

export function ChatPanel(): React.JSX.Element {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // keep the newest message in view (inside the chat box only)
  useEffect((): void => {
    const list: HTMLDivElement | null = listRef.current;
    if (list) {
      list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
    }
  }, [messages, loading, error]);

  async function requestReply(history: ChatMessage[]): Promise<void> {
    setLoading(true);
    setError(null);
    try {
      const data: ChatResponse = await apiFetchAuth<ChatResponse>(
        "/api/ai/chat",
        {
          method: "POST",
          body: {
            messages: history.map((message: ChatMessage) => ({
              role: message.role,
              text: message.text.slice(0, MAX_LENGTH),
            })),
          },
        },
      );
      setMessages((current: ChatMessage[]): ChatMessage[] => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "model",
          text: data.reply,
          batches: data.batches,
        },
      ]);
    } catch (requestError) {
      // the server sends a friendly message for a busy AI or a reached free limit
      setError(
        requestError instanceof ApiError
          ? requestError.message
          : t("assistant.error"),
      );
    } finally {
      setLoading(false);
    }
  }

  function submit(text: string): void {
    const trimmed: string = text.trim();
    if (trimmed === "" || loading) {
      return;
    }

    // an unanswered question (after an error) is replaced by the new one
    const last: ChatMessage | undefined = messages[messages.length - 1];
    const base: ChatMessage[] =
      last?.role === "user" ? messages.slice(0, -1) : messages;
    const history: ChatMessage[] = [
      ...base,
      { id: crypto.randomUUID(), role: "user", text: trimmed },
    ];

    setMessages(history);
    setInput("");
    void requestReply(history);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    submit(input);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>): void {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      submit(input);
    }
  }

  function handleNewChat(): void {
    setMessages([]);
    setInput("");
    setError(null);
  }

  return (
    <section
      aria-label={t("assistant.chatLabel")}
      className="flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm"
    >
      <header className="flex items-center justify-between gap-3 border-b bg-secondary/40 px-4 py-3">
        <div className="flex items-center gap-3">
          <AssistantAvatar />
          <div>
            <p className="font-semibold leading-tight">
              {t("assistant.title")}
            </p>
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <Sparkles className="size-3" />
              Gemini
            </p>
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={loading || (messages.length === 0 && error === null)}
          onClick={handleNewChat}
        >
          <RotateCcw className="size-4" />
          {t("assistant.newChat")}
        </Button>
      </header>

      <div
        ref={listRef}
        className="h-[26rem] space-y-5 overflow-y-auto p-4 sm:h-[30rem]"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <AssistantAvatar />
          <p className="max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-4 py-3 text-sm leading-relaxed">
            {t("assistant.welcome")}
          </p>
        </div>

        {messages.length === 0 ? (
          <div className="space-y-2 pl-11">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {t("assistant.try")}
            </p>
            <div className="flex flex-wrap gap-2">
              {PROMPTS.map((key: TranslationKey) => (
                <Button
                  key={key}
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-auto whitespace-normal py-2 text-left"
                  disabled={loading}
                  onClick={(): void => submit(t(key))}
                >
                  {t(key)}
                </Button>
              ))}
            </div>
          </div>
        ) : null}

        {messages.map((message: ChatMessage) =>
          message.role === "user" ? (
            <div
              key={message.id}
              className="flex items-start justify-end gap-3"
            >
              <p className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-tr-sm bg-primary px-4 py-3 text-sm leading-relaxed text-primary-foreground">
                {message.text}
              </p>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                <User className="size-4" />
              </span>
            </div>
          ) : (
            <div key={message.id} className="flex items-start gap-3">
              <AssistantAvatar />
              <div className="min-w-0 max-w-[85%] space-y-3">
                <p className="whitespace-pre-wrap break-words rounded-2xl rounded-tl-sm bg-muted px-4 py-3 text-sm leading-relaxed">
                  {cleanReply(message.text)}
                </p>
                {message.batches && message.batches.length > 0 ? (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {t("assistant.recommended")}
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {message.batches.map((batch: RecommendedBatch) => (
                        <RecommendedBatchCard key={batch._id} batch={batch} />
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          ),
        )}

        {loading ? (
          <div className="flex items-start gap-3" role="status">
            <AssistantAvatar />
            <p className="flex items-center gap-2 rounded-2xl rounded-tl-sm bg-muted px-4 py-3 text-sm text-muted-foreground">
              <span className="flex gap-1" aria-hidden="true">
                <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-primary" />
              </span>
              {t("assistant.thinking")}
            </p>
          </div>
        ) : null}

        {error ? (
          <div
            role="alert"
            className="ml-11 space-y-3 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm"
          >
            <p>{error}</p>
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={loading}
              onClick={(): void => {
                void requestReply(messages);
              }}
            >
              <RefreshCw className="size-4" />
              {t("assistant.retry")}
            </Button>
          </div>
        ) : null}
      </div>

      <form onSubmit={handleSubmit} className="border-t p-3 sm:p-4">
        <div className="flex items-end gap-2">
          <Textarea
            rows={2}
            maxLength={MAX_LENGTH}
            value={input}
            placeholder={t("assistant.placeholder")}
            aria-label={t("assistant.placeholder")}
            className="min-h-11 resize-none"
            onChange={(event): void => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
          />
          <Button
            type="submit"
            size="lg"
            disabled={loading || input.trim() === ""}
            aria-label={t("assistant.send")}
          >
            {loading ? (
              <Loader2 className="size-5 animate-spin" />
            ) : (
              <SendHorizontal className="size-5" />
            )}
            <span className="hidden sm:inline">{t("assistant.send")}</span>
          </Button>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {t("assistant.disclaimer")}
        </p>
      </form>
    </section>
  );
}
