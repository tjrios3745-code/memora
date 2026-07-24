"use client";

import {
  CornerDownLeft,
  Mic,
  Send,
} from "lucide-react";

import {
  type KeyboardEvent,
  useRef,
} from "react";

type ChatInputProps = {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
  placeholder?: string;
};

export default function ChatInput({
  value,
  onChange,
  onSend,
  disabled = false,
  placeholder =
    "Pergunte algo sobre suas memórias...",
}: ChatInputProps) {
  const textareaRef =
    useRef<HTMLTextAreaElement | null>(
      null
    );

  function handleKeyDown(
    event: KeyboardEvent<HTMLTextAreaElement>
  ): void {
    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {
      event.preventDefault();

      if (
        value.trim() &&
        !disabled
      ) {
        onSend();
      }
    }
  }

  return (
    <div
      className="rounded-3xl border p-3 shadow-xl"
      style={{
        backgroundColor:
          "var(--background-card)",
        borderColor: "var(--border)",
        color: "var(--foreground)",
      }}
    >
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        onKeyDown={handleKeyDown}
        disabled={disabled}
        rows={2}
        maxLength={4000}
        placeholder={placeholder}
        aria-label="Mensagem para o Memora AI"
        className="max-h-40 min-h-14 w-full resize-none bg-transparent px-2 py-2 text-sm leading-6 outline-none placeholder:opacity-60 sm:text-base"
        style={{
          color: "var(--foreground)",
        }}
      />

      <div className="mt-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled
            title="Gravação de voz em breve"
            aria-label="Gravação de voz em breve"
            className="flex h-10 w-10 items-center justify-center rounded-xl border opacity-50"
            style={{
              borderColor: "var(--border)",
              color:
                "var(--foreground-muted)",
            }}
          >
            <Mic size={18} />
          </button>

          <p
            className="hidden items-center gap-1 text-[11px] sm:flex"
            style={{
              color:
                "var(--foreground-muted)",
            }}
          >
            <CornerDownLeft size={13} />
            Enter para enviar
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span
            className="hidden text-[11px] sm:inline"
            style={{
              color:
                "var(--foreground-muted)",
            }}
          >
            {value.length}/4000
          </span>

          <button
            type="button"
            onClick={onSend}
            disabled={
              disabled || !value.trim()
            }
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send size={17} />
            <span className="hidden sm:inline">
              Enviar
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}