"use client";

import {
  Archive,
  Pencil,
  Star,
  Trash2,
} from "lucide-react";

import Button from "@/components/ui/button/Button";
import { Card } from "@/components/ui/card/Card";
import { Badge } from "@/components/ui/display/Badge";

import type { Memory } from "@/types/memory";

interface MemoryCardProps {
  memory: Memory;
  onOpen?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onFavorite?: () => void;
  onArchive?: () => void;
}

export default function MemoryCard({
  memory,
  onOpen,
  onEdit,
  onDelete,
  onFavorite,
  onArchive,
}: MemoryCardProps) {
  return (
    <Card className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 transition hover:border-blue-500/60 hover:shadow-xl">
      <button
        type="button"
        onClick={onOpen}
        className="w-full cursor-pointer text-left"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-semibold text-white">
              {memory.title}
            </h3>

            <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-400">
              {memory.summary || "Sem resumo."}
            </p>
          </div>

          {memory.favorite && (
            <Star
              size={19}
              className="shrink-0 fill-yellow-400 text-yellow-400"
            />
          )}
        </div>

        {(memory.category || memory.tags?.length > 0) && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {memory.category && (
              <Badge>
                {memory.category}
              </Badge>
            )}

            {memory.tags?.slice(0, 3).map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        )}
      </button>

      <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-zinc-800 pt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onFavorite}
          aria-label={
            memory.favorite
              ? "Remover dos favoritos"
              : "Adicionar aos favoritos"
          }
          className="flex h-10 w-10 items-center justify-center p-0"
        >
          <Star
            size={17}
            className={
              memory.favorite
                ? "fill-yellow-400 text-yellow-400"
                : ""
            }
          />
        </Button>

        <Button
          type="button"
          variant="secondary"
          onClick={onArchive}
          aria-label="Arquivar memória"
          className="flex h-10 w-10 items-center justify-center p-0"
        >
          <Archive size={17} />
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={onEdit}
          aria-label="Editar memória"
          className="flex h-10 w-10 items-center justify-center p-0"
        >
          <Pencil size={17} />
        </Button>

        <Button
          type="button"
          variant="danger"
          onClick={onDelete}
          aria-label="Excluir memória"
          className="flex h-10 w-10 items-center justify-center p-0"
        >
          <Trash2 size={17} />
        </Button>
      </div>
    </Card>
  );
}