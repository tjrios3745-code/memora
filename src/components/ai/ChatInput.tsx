"use client";

import { useState } from "react";
import { ArrowUp, Paperclip } from "lucide-react";

type ChatInputProps = {
  loading?: boolean;
  onSend: (message: string) => void;
};

export default function ChatInput({
  loading = false,
  onSend,
}: ChatInputProps) {
  const [message, setMessage] = useState("");

  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const text = message.trim();

    if (!text || loading) {
      return;
    }

    onSend(text);

    setMessage("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-slate-800 bg-slate-950 p-5"
    >
      <div className="mx-auto flex w-full max-w-5xl items-end gap-3 rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 transition focus-within:border-blue-500">
        <button
          type="button"
          className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-800 hover:text-white"
        >
          <Paperclip size={20} />
        </button>

        <textarea
          rows={1}
          value={message}
          disabled={loading}
          placeholder="Pergunte qualquer coisa..."
          onChange={(e) =>
            setMessage(e.target.value)
          }
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.shiftKey
            ) {
              e.preventDefault();

              const text = message.trim();

              if (!text || loading) {
                return;
              }

              onSend(text);

              setMessage("");
            }
          }}
          className="max-h-40 min-h-[28px] flex-1 resize-none bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
        />

        <button
          type="submit"
          disabled={!message.trim() || loading}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowUp size={18} />
        </button>
      </div>

      <p className="mt-3 text-center text-xs text-slate-500">
        O Memora AI pode cometer erros. Sempre confira informações importantes.
      </p>
    </form>
  );
}