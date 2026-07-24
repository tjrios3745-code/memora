"use client";

import { Brain, Sparkles } from "lucide-react";

type ChatHeaderProps = {
  userName?: string;
};

export default function ChatHeader({
  userName = "Usuário",
}: ChatHeaderProps) {
  return (
    <header className="border-b border-slate-800 bg-slate-950/80 px-6 py-5 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-5xl items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-950/30">
          <Brain size={24} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-white">
              Memora AI
            </h1>

            <span className="inline-flex items-center gap-1 rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-blue-300">
              <Sparkles size={11} />
              Preview
            </span>
          </div>

          <p className="mt-1 truncate text-sm text-slate-500">
            Olá, {userName}. Pergunte qualquer coisa sobre suas memórias.
          </p>
        </div>

        <span className="hidden rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 sm:inline-flex">
          Online
        </span>
      </div>
    </header>
  );
}