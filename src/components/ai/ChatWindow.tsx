"use client";

import {
  Brain,
  FileSearch,
  Lightbulb,
  MessageCircleMore,
  Sparkles,
} from "lucide-react";

import {
  useEffect,
  useRef,
} from "react";

import ChatInput from "@/components/ai/ChatInput";
import MessageBubble from "@/components/ai/MessageBubble";
import TypingIndicator from "@/components/ai/TypingIndicator";

import type {
  ChatMessage,
  SuggestedQuestion,
} from "@/types/chat";

type ChatWindowProps = {
  messages: ChatMessage[];
  input: string;
  loading: boolean;
  onInputChange: (value: string) => void;
  onSend: () => void;
  onSuggestionClick: (
    question: string
  ) => void;
};

const suggestions: SuggestedQuestion[] = [
  {
    id: "recent",
    label: "Memórias recentes",
    question:
      "Quais foram as minhas memórias mais recentes?",
  },
  {
    id: "important",
    label: "Assuntos importantes",
    question:
      "Quais assuntos importantes aparecem nas minhas memórias?",
  },
  {
    id: "documents",
    label: "Encontrar documentos",
    question:
      "Quais documentos e contratos estão salvos nas minhas memórias?",
  },
  {
    id: "summary",
    label: "Resumo geral",
    question:
      "Faça um resumo geral das minhas memórias.",
  },
];

export default function ChatWindow({
  messages,
  input,
  loading,
  onInputChange,
  onSend,
  onSuggestionClick,
}: ChatWindowProps) {
  const bottomRef =
    useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  const isEmpty =
    messages.length === 0;

  return (
    <section
      className="flex min-h-[calc(100dvh-12rem)] flex-col overflow-hidden rounded-3xl border"
      style={{
        backgroundColor:
          "var(--background-secondary)",
        borderColor: "var(--border)",
        color: "var(--foreground)",
      }}
    >
      <header
        className="flex items-center justify-between gap-4 border-b px-4 py-4 sm:px-6"
        style={{
          backgroundColor:
            "var(--background-card)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-lg">
            <Brain size={22} />
          </div>

          <div className="min-w-0">
            <h2 className="truncate font-bold">
              Memora AI
            </h2>

            <p
              className="mt-0.5 truncate text-xs"
              style={{
                color:
                  "var(--foreground-muted)",
              }}
            >
              Converse com a sua vida.
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-semibold text-emerald-500">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Online
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6">
        <div className="mx-auto w-full max-w-4xl">
          {isEmpty ? (
            <EmptyChat
              onSuggestionClick={
                onSuggestionClick
              }
            />
          ) : (
            <div className="space-y-6">
              {messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                />
              ))}

              {loading && (
                <TypingIndicator />
              )}
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      <footer
        className="border-t p-3 sm:p-5"
        style={{
          backgroundColor:
            "var(--background-card)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto w-full max-w-4xl">
          <ChatInput
            value={input}
            onChange={onInputChange}
            onSend={onSend}
            disabled={loading}
          />

          <p
            className="mt-3 text-center text-[11px]"
            style={{
              color:
                "var(--foreground-muted)",
            }}
          >
            O Memora AI ainda está em fase
            inicial. Confirme informações
            importantes nas memórias originais.
          </p>
        </div>
      </footer>
    </section>
  );
}

function EmptyChat({
  onSuggestionClick,
}: {
  onSuggestionClick: (
    question: string
  ) => void;
}) {
  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center py-8 text-center">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-2xl">
          <Sparkles size={34} />
        </div>
      </div>

      <h2 className="mt-7 text-2xl font-bold sm:text-3xl">
        Converse com a sua vida
      </h2>

      <p
        className="mt-3 max-w-xl text-sm leading-7 sm:text-base"
        style={{
          color: "var(--foreground-muted)",
        }}
      >
        Faça perguntas sobre documentos,
        decisões, pessoas, projetos e tudo o
        que você guardou no Memora.
      </p>

      <div className="mt-8 grid w-full max-w-2xl gap-3 sm:grid-cols-2">
        {suggestions.map(
          (suggestion, index) => (
            <button
              key={suggestion.id}
              type="button"
              onClick={() =>
                onSuggestionClick(
                  suggestion.question
                )
              }
              className="group flex items-start gap-3 rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:border-violet-500/30 hover:bg-violet-500/5"
              style={{
                backgroundColor:
                  "var(--background-card)",
                borderColor:
                  "var(--border)",
              }}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
                <SuggestionIcon
                  index={index}
                />
              </div>

              <div>
                <p className="text-sm font-semibold">
                  {suggestion.label}
                </p>

                <p
                  className="mt-1 line-clamp-2 text-xs leading-5"
                  style={{
                    color:
                      "var(--foreground-muted)",
                  }}
                >
                  {suggestion.question}
                </p>
              </div>
            </button>
          )
        )}
      </div>
    </div>
  );
}

function SuggestionIcon({
  index,
}: {
  index: number;
}) {
  if (index === 0) {
    return <MessageCircleMore size={18} />;
  }

  if (index === 1) {
    return <Lightbulb size={18} />;
  }

  if (index === 2) {
    return <FileSearch size={18} />;
  }

  return <Brain size={18} />;
}