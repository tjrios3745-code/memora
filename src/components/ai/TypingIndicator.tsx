"use client";

import { Brain } from "lucide-react";

export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
        <Brain size={20} />
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/70 px-5 py-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
          Memora AI
        </p>

        <div className="mt-3 flex items-center gap-1.5">
          <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.15s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" />
        </div>
      </div>
    </div>
  );
}