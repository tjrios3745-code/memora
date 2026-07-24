"use client";

import {
  AlertCircle,
  Brain,
  User,
} from "lucide-react";

import type { ChatMessage } from "@/types/chat";

type MessageBubbleProps = {
  message: ChatMessage;
};

export default function MessageBubble({
  message,
}: MessageBubbleProps) {
  const isUser =
    message.role === "user";

  return (
    <article
      className={`flex w-full gap-3 ${
        isUser
          ? "justify-end"
          : "justify-start"
      }`}
    >
      {!isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-md">
          <Brain size={18} />
        </div>
      )}

      <div
        className={`max-w-[88%] sm:max-w-[78%] ${
          isUser ? "order-first" : ""
        }`}
      >
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-7 sm:px-5 ${
            isUser
              ? "rounded-br-md bg-gradient-to-r from-blue-600 to-violet-600 text-white"
              : "rounded-bl-md border"
          }`}
          style={
            isUser
              ? undefined
              : {
                  backgroundColor:
                    "var(--background-card)",
                  borderColor:
                    "var(--border)",
                  color:
                    "var(--foreground)",
                }
          }
        >
          <p className="whitespace-pre-wrap break-words">
            {message.content}
          </p>
        </div>

        <div
          className={`mt-1.5 flex items-center gap-2 text-[11px] ${
            isUser
              ? "justify-end"
              : "justify-start"
          }`}
          style={{
            color:
              "var(--foreground-muted)",
          }}
        >
          <span>
            {formatMessageTime(
              message.createdAt
            )}
          </span>

          {message.status === "error" && (
            <span className="inline-flex items-center gap-1 text-red-500">
              <AlertCircle size={12} />
              Falha ao enviar
            </span>
          )}
        </div>
      </div>

      {isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
          style={{
            backgroundColor:
              "var(--background-secondary)",
            borderColor: "var(--border)",
            color: "var(--foreground)",
          }}
        >
          <User size={17} />
        </div>
      )}
    </article>
  );
}

function formatMessageTime(
  value: string
): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat(
    "pt-BR",
    {
      hour: "2-digit",
      minute: "2-digit",
    }
  ).format(date);
}