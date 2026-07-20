"use client";

import { Brain, Copy, UserRound } from "lucide-react";

import type { ChatMessage } from "@/types/chat";

type MessageProps = {
  message: ChatMessage;
};

export default function Message({
  message,
}: MessageProps) {
  const isUser = message.role === "user";

  async function handleCopy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(
        message.content
      );
    } catch (error) {
      console.error(
        "Não foi possível copiar a mensagem:",
        error
      );
    }
  }

  return (
    <article
      className={`flex gap-4 ${
        isUser
          ? "justify-end"
          : "justify-start"
      }`}
    >
      {!isUser && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
          <Brain size={20} />
        </div>
      )}

      <div
        className={`group max-w-[85%] rounded-3xl px-5 py-4 sm:max-w-[75%] ${
          isUser
            ? "bg-blue-600 text-white"
            : "border border-slate-800 bg-slate-900/70 text-slate-200"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p
              className={`text-xs font-semibold uppercase tracking-wider ${
                isUser
                  ? "text-blue-100"
                  : "text-blue-400"
              }`}
            >
              {isUser ? "Você" : "Memora AI"}
            </p>

            <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-7">
              {message.content}
            </p>
          </div>

          {!isUser && (
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copiar resposta"
              title="Copiar resposta"
              className="shrink-0 rounded-lg p-2 text-slate-500 opacity-0 transition hover:bg-slate-800 hover:text-white group-hover:opacity-100"
            >
              <Copy size={16} />
            </button>
          )}
        </div>

        <p
          className={`mt-3 text-[11px] ${
            isUser
              ? "text-blue-100/70"
              : "text-slate-600"
          }`}
        >
          {formatTime(message.createdAt)}
        </p>
      </div>

      {isUser && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-300">
          <UserRound size={20} />
        </div>
      )}
    </article>
  );
}

function formatTime(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}