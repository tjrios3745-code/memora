"use client";

import {
  ArrowUpRight,
  Lightbulb,
} from "lucide-react";

type SuggestionCardProps = {
  title: string;
  description?: string;
  onClick: () => void;
};

export default function SuggestionCard({
  title,
  description,
  onClick,
}: SuggestionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full items-start gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 text-left transition hover:-translate-y-0.5 hover:border-blue-500/35 hover:bg-slate-900"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
        <Lightbulb size={19} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="font-semibold text-white">
          {title}
        </p>

        {description && (
          <p className="mt-1 text-sm leading-6 text-slate-500">
            {description}
          </p>
        )}
      </div>

      <ArrowUpRight
        size={18}
        className="mt-1 shrink-0 text-slate-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-400"
      />
    </button>
  );
}