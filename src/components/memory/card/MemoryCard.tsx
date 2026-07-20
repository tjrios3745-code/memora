"use client";

import {
  Archive,
  ArrowUpRight,
  CalendarDays,
  FileText,
  Pencil,
  Star,
  Trash2,
} from "lucide-react";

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
  const description =
    memory.summary?.trim() ||
    memory.content?.trim() ||
    "Nenhuma descrição adicionada.";

  const tags = memory.tags ?? [];

  return (
    <article
      className="group relative overflow-hidden rounded-3xl border p-4 transition duration-300 hover:-translate-y-1 hover:border-violet-500/30 hover:shadow-[0_24px_70px_rgba(139,92,246,0.12)] sm:p-5"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--background-card)",
        color: "var(--foreground)",
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.12),transparent_38%)] opacity-0 transition duration-300 group-hover:opacity-100" />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onOpen}
            disabled={!onOpen}
            className="flex min-w-0 flex-1 items-start gap-3 text-left disabled:cursor-default sm:gap-4"
          >
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border text-violet-500 transition group-hover:border-violet-500/30 group-hover:bg-violet-500/10 sm:h-12 sm:w-12"
              style={{
                borderColor: "var(--border)",
                backgroundColor:
                  "var(--background-secondary)",
              }}
            >
              <FileText size={21} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex min-w-0 items-center gap-2">
                <h3
                  className="truncate text-base font-bold sm:text-lg"
                  style={{
                    color: "var(--foreground)",
                  }}
                >
                  {memory.title}
                </h3>

                {memory.favorite && (
                  <Star
                    size={16}
                    className="shrink-0 fill-yellow-400 text-yellow-400"
                  />
                )}
              </div>

              <p
                className="mt-2 line-clamp-2 text-sm leading-6"
                style={{
                  color: "var(--foreground-muted)",
                }}
              >
                {description}
              </p>
            </div>
          </button>

          {onOpen && (
            <button
              type="button"
              onClick={onOpen}
              aria-label="Abrir memória"
              title="Abrir memória"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-violet-500"
              style={{
                borderColor: "var(--border)",
                backgroundColor:
                  "var(--background-secondary)",
                color: "var(--foreground-muted)",
              }}
            >
              <ArrowUpRight size={17} />
            </button>
          )}
        </div>

        {(memory.category || tags.length > 0) && (
          <div className="mt-5 flex flex-wrap gap-2">
            {memory.category && (
              <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-500">
                {memory.category}
              </span>
            )}

            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full border px-3 py-1 text-xs"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor:
                    "var(--background-secondary)",
                  color: "var(--foreground-muted)",
                }}
              >
                #{tag}
              </span>
            ))}

            {tags.length > 3 && (
              <span
                className="rounded-full border px-3 py-1 text-xs"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor:
                    "var(--background-secondary)",
                  color: "var(--foreground-muted)",
                }}
              >
                +{tags.length - 3}
              </span>
            )}
          </div>
        )}

        <div
          className="mt-5 flex flex-col gap-4 border-t pt-4 sm:flex-row sm:items-center sm:justify-between"
          style={{
            borderColor: "var(--border)",
          }}
        >
          <div
            className="flex items-center gap-2 text-xs"
            style={{
              color: "var(--foreground-muted)",
            }}
          >
            <CalendarDays size={14} />

            <span>
              Atualizada em{" "}
              {formatMemoryDate(memory.updated_at)}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2">
            {onFavorite && (
              <ActionButton
                label={
                  memory.favorite
                    ? "Remover dos favoritos"
                    : "Adicionar aos favoritos"
                }
                onClick={onFavorite}
                active={memory.favorite}
              >
                <Star
                  size={16}
                  className={
                    memory.favorite
                      ? "fill-yellow-400 text-yellow-400"
                      : ""
                  }
                />
              </ActionButton>
            )}

            {onArchive && (
              <ActionButton
                label="Arquivar memória"
                onClick={onArchive}
              >
                <Archive size={16} />
              </ActionButton>
            )}

            {onEdit && (
              <ActionButton
                label="Editar memória"
                onClick={onEdit}
                hoverClass="hover:border-cyan-500/30 hover:bg-cyan-500/10 hover:text-cyan-500"
              >
                <Pencil size={16} />
              </ActionButton>
            )}

            {onDelete && (
              <ActionButton
                label="Excluir memória"
                onClick={onDelete}
                hoverClass="hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-500"
              >
                <Trash2 size={16} />
              </ActionButton>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

type ActionButtonProps = {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  active?: boolean;
  hoverClass?: string;
};

function ActionButton({
  label,
  onClick,
  children,
  active = false,
  hoverClass = "hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-violet-500",
}: ActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`flex h-9 w-9 items-center justify-center rounded-xl border transition ${hoverClass} ${
        active ? "text-yellow-400" : ""
      }`}
      style={{
        borderColor: "var(--border)",
        backgroundColor:
          "var(--background-secondary)",
        color: active
          ? "#facc15"
          : "var(--foreground-muted)",
      }}
    >
      {children}
    </button>
  );
}

function formatMemoryDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "data indisponível";
  }

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(date);
}