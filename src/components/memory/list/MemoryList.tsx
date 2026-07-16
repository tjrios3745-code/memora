"use client";

import MemoryCard from "@/components/memory/card/MemoryCard";
import type { Memory } from "@/types/memory";

type MemoryListProps = {
  memories: Memory[];
  loading?: boolean;
  onOpen?: (memory: Memory) => void;
  onEdit?: (memory: Memory) => void;
  onDelete?: (memory: Memory) => void;
  onFavorite?: (memory: Memory) => void;
  onArchive?: (memory: Memory) => void;
};

export default function MemoryList({
  memories,
  loading = false,
  onOpen,
  onEdit,
  onDelete,
  onFavorite,
  onArchive,
}: MemoryListProps) {
  if (loading) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center">
        <p className="text-zinc-400">
          Carregando memórias...
        </p>
      </div>
    );
  }

  if (memories.length === 0) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center">
        <h2 className="text-xl font-semibold text-white">
          Nenhuma memória encontrada
        </h2>

        <p className="mt-2 text-zinc-400">
          Crie sua primeira memória para começar.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {memories.map((memory) => (
        <MemoryCard
          key={memory.id}
          memory={memory}
          onOpen={() => onOpen?.(memory)}
          onEdit={() => onEdit?.(memory)}
          onDelete={() => onDelete?.(memory)}
          onFavorite={() => onFavorite?.(memory)}
          onArchive={() => onArchive?.(memory)}
        />
      ))}
    </div>
  );
}