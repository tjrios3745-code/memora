"use client";

import { Brain, Plus } from "lucide-react";

import Button from "@/components/ui/button/Button";

type EmptyMemoriesProps = {
  title?: string;
  description?: string;
  showCreateButton?: boolean;
  onCreate?: () => void;
};

export default function EmptyMemories({
  title = "Nenhuma memória encontrada",
  description = "Crie sua primeira memória para começar.",
  showCreateButton = true,
  onCreate,
}: EmptyMemoriesProps) {
  return (
    <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/50 px-6 py-14 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
        <Brain size={26} />
      </div>

      <h2 className="mt-5 text-xl font-semibold text-white">
        {title}
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-400">
        {description}
      </p>

      {showCreateButton && onCreate && (
        <Button
          type="button"
          onClick={onCreate}
          className="mt-6"
        >
          <span className="flex items-center gap-2">
            <Plus size={18} />
            Nova memória
          </span>
        </Button>
      )}
    </div>
  );
}