"use client";

import {
  Archive,
  CalendarDays,
  Pencil,
  Star,
  Tags,
  Trash2,
  X,
} from "lucide-react";

import Button from "@/components/ui/button/Button";
import { Badge } from "@/components/ui/display/Badge";
import type { Memory } from "@/types/memory";

type MemoryDetailsProps = {
  open: boolean;
  memory: Memory | null;
  onClose: () => void;
  onEdit?: (memory: Memory) => void;
  onFavorite?: (memory: Memory) => void;
  onArchive?: (memory: Memory) => void;
  onDelete?: (memory: Memory) => void;
};

export default function MemoryDetails({
  open,
  memory,
  onClose,
  onEdit,
  onFavorite,
  onArchive,
  onDelete,
}: MemoryDetailsProps) {
  if (!open || !memory) {
    return null;
  }

  const createdDate = formatDate(memory.created_at);
  const updatedDate = formatDate(memory.updated_at);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="memory-details-title"
        className="ml-auto flex h-full w-full max-w-2xl flex-col border-l border-zinc-800 bg-zinc-950 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-4 border-b border-zinc-800 p-6">
          <div className="min-w-0">
            <h2
              id="memory-details-title"
              className="break-words text-2xl font-bold text-white"
            >
              {memory.title}
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Atualizada em {updatedDate}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes"
            className="rounded-xl p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
          >
            <X size={22} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          {memory.summary && (
            <section>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                Resumo
              </h3>

              <p className="mt-3 leading-7 text-zinc-300">
                {memory.summary}
              </p>
            </section>
          )}

          <section className="mt-8">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
              Conteúdo
            </h3>

            <div className="mt-3 whitespace-pre-wrap rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 leading-7 text-zinc-300">
              {memory.content || "Esta memória não possui conteúdo."}
            </div>
          </section>

          {(memory.category || memory.tags.length > 0) && (
            <section className="mt-8">
              <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-zinc-500">
                <Tags size={16} />
                Organização
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {memory.category && (
                  <Badge>
                    {memory.category}
                  </Badge>
                )}

                {memory.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                  >
                    #{tag}
                  </Badge>
                ))}
              </div>
            </section>
          )}

          <section className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
              <div className="flex items-center gap-2 text-sm text-zinc-500">
                <CalendarDays size={16} />
                Criada em
              </div>

              <p className="mt-2 text-zinc-300">
                {createdDate}
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
              <div className="flex items-center gap-2 text-sm text-zinc-500">
                <CalendarDays size={16} />
                Última atualização
              </div>

              <p className="mt-2 text-zinc-300">
                {updatedDate}
              </p>
            </div>
          </section>
        </div>

        <footer className="flex flex-wrap gap-3 border-t border-zinc-800 p-6">
          <Button
            type="button"
            variant="outline"
            onClick={() => onEdit?.(memory)}
          >
            <span className="flex items-center gap-2">
              <Pencil size={17} />
              Editar
            </span>
          </Button>

          <Button
            type="button"
            variant="secondary"
            onClick={() => onFavorite?.(memory)}
          >
            <span className="flex items-center gap-2">
              <Star
                size={17}
                className={
                  memory.favorite
                    ? "fill-yellow-400 text-yellow-400"
                    : ""
                }
              />

              {memory.favorite
                ? "Desfavoritar"
                : "Favoritar"}
            </span>
          </Button>

          <Button
            type="button"
            variant="secondary"
            onClick={() => onArchive?.(memory)}
          >
            <span className="flex items-center gap-2">
              <Archive size={17} />

              {memory.archived
                ? "Restaurar"
                : "Arquivar"}
            </span>
          </Button>

          <Button
            type="button"
            variant="danger"
            onClick={() => onDelete?.(memory)}
            className="sm:ml-auto"
          >
            <span className="flex items-center gap-2">
              <Trash2 size={17} />
              Excluir
            </span>
          </Button>
        </footer>
      </aside>
    </div>
  );
}

function formatDate(value: string | null) {
  if (!value) {
    return "Não informado";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Não informado";
  }

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}