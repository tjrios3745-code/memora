"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Archive,
  RotateCcw,
  Trash2,
} from "lucide-react";

import AppLayout from "@/components/layout/AppLayout";
import EmptyState from "@/components/memory/EmptyState";
import LoadingGrid from "@/components/memory/LoadingGrid";
import MemoryCard from "@/components/memory/card/MemoryCard";

import MemoryToolbar, {
  type MemoryDisplayMode,
  type MemorySortOption,
} from "@/components/memory/list/MemoryToolbar";

import EditMemoryModal from "@/components/memory/editor/EditMemoryModal";
import MemoryDetailsModal from "@/components/memory/details/MemoryDetailsModal";

import type {
  MemoryFormData,
} from "@/components/memory/editor/MemoryEditor";

import { useAuth } from "@/hooks/useAuth";

import {
  type MemoryCollectionType,
  useMemoryCollection,
} from "@/hooks/useMemoryCollection";

import {
  archiveMemory,
  deleteMemory,
  favoriteMemory,
  restoreMemory,
  updateLastOpened,
  updateMemory,
} from "@/services/memoryService";

import {
  uploadAndRegisterMemoryFile,
} from "@/services/fileService";

import { useNewMemory } from "@/contexts/NewMemoryContext";

import type { Memory } from "@/types/memory";

type MemoryListPageProps = {
  type: MemoryCollectionType;
};

const pageSettings: Record<
  MemoryCollectionType,
  {
    title: string;
    label: string;
    heading: string;
    description: string;
    emptyTitle: string;
    emptyDescription: string;
  }
> = {
  all: {
    title: "Biblioteca",
    label: "Todas as memórias",
    heading: "Sua biblioteca inteligente",
    description:
      "Pesquise, filtre e organize tudo o que você guardou no Memora.",
    emptyTitle:
      "Você ainda não possui memórias",
    emptyDescription:
      "Crie sua primeira memória para começar a organizar suas informações.",
  },

  favorites: {
    title: "Favoritas",
    label: "Memórias favoritas",
    heading: "Tudo o que é importante",
    description:
      "Encontre rapidamente as memórias que você marcou como favoritas.",
    emptyTitle:
      "Você ainda não possui favoritas",
    emptyDescription:
      "Marque uma memória com a estrela para encontrá-la aqui.",
  },

  recent: {
    title: "Recentes",
    label: "Atividade recente",
    heading: "Continue de onde parou",
    description:
      "Veja as memórias abertas ou atualizadas recentemente.",
    emptyTitle:
      "Nenhuma memória recente",
    emptyDescription:
      "Abra uma memória para que ela apareça nesta página.",
  },

  archived: {
    title: "Arquivadas",
    label: "Arquivo",
    heading: "Memórias arquivadas",
    description:
      "Restaure ou exclua permanentemente os registros arquivados.",
    emptyTitle:
      "Nenhuma memória arquivada",
    emptyDescription:
      "Quando você arquivar uma memória, ela aparecerá aqui.",
  },
};

export default function MemoryListPage({
  type,
}: MemoryListPageProps) {
  const { user } = useAuth();

  const { openNewMemory } =
    useNewMemory();

  const {
    memories,
    loading,
    errorMessage,
    reload,
  } = useMemoryCollection(type);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [
    favoritesOnly,
    setFavoritesOnly,
  ] = useState(false);

  const [sort, setSort] =
    useState<MemorySortOption>("recent");

  const [displayMode, setDisplayMode] =
    useState<MemoryDisplayMode>("grid");

  const [
    editingMemory,
    setEditingMemory,
  ] = useState<Memory | null>(null);

  const [
    selectedMemory,
    setSelectedMemory,
  ] = useState<Memory | null>(null);

  const settings = pageSettings[type];

  useEffect(() => {
    const savedMode =
      window.localStorage.getItem(
        "memora-library-display-mode"
      );

    if (
      savedMode === "grid" ||
      savedMode === "list"
    ) {
      setDisplayMode(savedMode);
    }
  }, []);

  function handleDisplayModeChange(
    mode: MemoryDisplayMode
  ): void {
    setDisplayMode(mode);

    window.localStorage.setItem(
      "memora-library-display-mode",
      mode
    );
  }

  const categories = useMemo(() => {
    return Array.from(
      new Set(
        memories
          .map((memory) =>
            memory.category?.trim()
          )
          .filter(
            (
              item
            ): item is string =>
              Boolean(item)
          )
      )
    ).sort((first, second) =>
      first.localeCompare(
        second,
        "pt-BR"
      )
    );
  }, [memories]);

  const filteredMemories =
    useMemo(() => {
      const normalizedSearch =
        normalizeText(search);

      const result = memories.filter(
        (memory) => {
          if (
            category &&
            memory.category !== category
          ) {
            return false;
          }

          if (
            favoritesOnly &&
            !memory.favorite
          ) {
            return false;
          }

          if (!normalizedSearch) {
            return true;
          }

          const searchableContent = [
            memory.title,
            memory.summary,
            memory.content,
            memory.category,
            ...(memory.tags ?? []),
          ]
            .filter(Boolean)
            .join(" ");

          return normalizeText(
            searchableContent
          ).includes(normalizedSearch);
        }
      );

      return [...result].sort(
        (first, second) =>
          compareMemories(
            first,
            second,
            sort
          )
      );
    }, [
      memories,
      search,
      category,
      favoritesOnly,
      sort,
    ]);

  async function handleOpenMemory(
    memory: Memory
  ): Promise<void> {
    setSelectedMemory(memory);

    const { error } =
      await updateLastOpened(memory.id);

    if (error) {
      console.error(
        "Erro ao registrar última abertura:",
        error
      );

      return;
    }

    const openedAt =
      new Date().toISOString();

    setSelectedMemory((current) =>
      current?.id === memory.id
        ? {
            ...current,
            last_opened: openedAt,
          }
        : current
    );
  }

  async function handleUpdateMemory(
    id: string,
    data: MemoryFormData
  ): Promise<void> {
    const { error } =
      await updateMemory(id, {
        title: data.title,
        summary: data.summary,
        content: data.content,
        category: data.category,
        tags: data.tags,
      });

    if (error) {
      throw error;
    }

    const failedUploads: string[] = [];

    if (user) {
      for (const file of data.files ?? []) {
        try {
          await uploadAndRegisterMemoryFile({
            file,
            userId: user.id,
            memoryId: id,
          });
        } catch (error) {
          console.error(
            `Erro ao enviar ${file.name}:`,
            error
          );

          failedUploads.push(file.name);
        }
      }
    }

    setEditingMemory(null);

    await reload();

    if (failedUploads.length > 0) {
      window.alert(
        `A memória foi atualizada, mas estes arquivos não puderam ser enviados:\n\n${failedUploads.join(
          "\n"
        )}`
      );
    }
  }

  async function handleFavorite(
    memory: Memory
  ): Promise<boolean> {
    const nextFavorite =
      !memory.favorite;

    const { error } =
      await favoriteMemory(
        memory.id,
        nextFavorite
      );

    if (error) {
      window.alert(error.message);
      return false;
    }

    setSelectedMemory((current) =>
      current?.id === memory.id
        ? {
            ...current,
            favorite: nextFavorite,
          }
        : current
    );

    await reload();

    return true;
  }

  async function handleArchive(
    memory: Memory
  ): Promise<boolean> {
    const confirmed = window.confirm(
      `Arquivar a memória “${memory.title}”?`
    );

    if (!confirmed) {
      return false;
    }

    const { error } =
      await archiveMemory(memory.id);

    if (error) {
      window.alert(error.message);
      return false;
    }

    setSelectedMemory(null);

    await reload();

    return true;
  }

  async function handleRestore(
    memory: Memory
  ): Promise<void> {
    const { error } =
      await restoreMemory(memory.id);

    if (error) {
      window.alert(error.message);
      return;
    }

    await reload();
  }

  async function handleDelete(
    memory: Memory
  ): Promise<boolean> {
    const confirmed = window.confirm(
      `Excluir permanentemente a memória “${memory.title}”?`
    );

    if (!confirmed) {
      return false;
    }

    const { error } =
      await deleteMemory(memory.id);

    if (error) {
      window.alert(error.message);
      return false;
    }

    setSelectedMemory(null);

    await reload();

    return true;
  }

  function handleEditFromDetails(): void {
    if (!selectedMemory) {
      return;
    }

    setEditingMemory(selectedMemory);
    setSelectedMemory(null);
  }

  const hasFilters =
    Boolean(search.trim()) ||
    Boolean(category) ||
    favoritesOnly;

  return (
    <AppLayout title={settings.title}>
      <div className="space-y-6">
        <section
          className="rounded-3xl border p-6 shadow-sm sm:p-8"
          style={{
            backgroundColor:
              "var(--background-card)",
            borderColor: "var(--border)",
            color: "var(--foreground)",
          }}
        >
          <p className="text-sm font-semibold text-violet-500">
            {settings.label}
          </p>

          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
            {settings.heading}
          </h1>

          <p
            className="mt-2 max-w-3xl text-sm leading-6"
            style={{
              color:
                "var(--foreground-muted)",
            }}
          >
            {settings.description}
          </p>
        </section>

        <MemoryToolbar
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          categories={categories}
          favoritesOnly={favoritesOnly}
          onFavoritesOnlyChange={
            setFavoritesOnly
          }
          sort={sort}
          onSortChange={setSort}
          displayMode={displayMode}
          onDisplayModeChange={
            handleDisplayModeChange
          }
          resultCount={
            filteredMemories.length
          }
          totalCount={memories.length}
          onNewMemory={openNewMemory}
          showNewMemory={type === "all"}
        />

        {errorMessage && (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4 text-sm text-red-500">
            {errorMessage}
          </div>
        )}

        {loading ? (
          <LoadingGrid />
        ) : filteredMemories.length === 0 ? (
          <EmptyState
            title={
              hasFilters
                ? "Nenhuma memória encontrada"
                : settings.emptyTitle
            }
            description={
              hasFilters
                ? "Tente remover alguns filtros ou pesquisar usando outros termos."
                : settings.emptyDescription
            }
            actionLabel={
              type === "all" && !hasFilters
                ? "Criar primeira memória"
                : undefined
            }
            onAction={
              type === "all" && !hasFilters
                ? openNewMemory
                : undefined
            }
          />
        ) : (
          <div
            className={
              displayMode === "grid"
                ? "grid gap-5 md:grid-cols-2 xl:grid-cols-3"
                : "space-y-4"
            }
          >
            {filteredMemories.map(
              (memory) =>
                type === "archived" ? (
                  <ArchivedMemoryCard
                    key={memory.id}
                    memory={memory}
                    onOpen={() =>
                      void handleOpenMemory(
                        memory
                      )
                    }
                    onRestore={() =>
                      void handleRestore(
                        memory
                      )
                    }
                    onDelete={() =>
                      void handleDelete(
                        memory
                      )
                    }
                  />
                ) : (
                  <MemoryCard
                    key={memory.id}
                    memory={memory}
                    onOpen={() =>
                      void handleOpenMemory(
                        memory
                      )
                    }
                    onEdit={() =>
                      setEditingMemory(
                        memory
                      )
                    }
                    onFavorite={() =>
                      void handleFavorite(
                        memory
                      )
                    }
                    onArchive={() =>
                      void handleArchive(
                        memory
                      )
                    }
                    onDelete={() =>
                      void handleDelete(
                        memory
                      )
                    }
                  />
                )
            )}
          </div>
        )}
      </div>

      <MemoryDetailsModal
        open={selectedMemory !== null}
        memory={selectedMemory}
        onClose={() =>
          setSelectedMemory(null)
        }
        onEdit={handleEditFromDetails}
        onFavorite={
          type !== "archived"
            ? async () => {
                if (!selectedMemory) {
                  return;
                }

                await handleFavorite(
                  selectedMemory
                );
              }
            : undefined
        }
        onArchive={
          type !== "archived"
            ? async () => {
                if (!selectedMemory) {
                  return;
                }

                await handleArchive(
                  selectedMemory
                );
              }
            : undefined
        }
        onDelete={async () => {
          if (!selectedMemory) {
            return;
          }

          await handleDelete(
            selectedMemory
          );
        }}
      />

      <EditMemoryModal
        open={editingMemory !== null}
        memory={editingMemory}
        onClose={() =>
          setEditingMemory(null)
        }
        onSave={handleUpdateMemory}
      />
    </AppLayout>
  );
}

function ArchivedMemoryCard({
  memory,
  onOpen,
  onRestore,
  onDelete,
}: {
  memory: Memory;
  onOpen: () => void;
  onRestore: () => void;
  onDelete: () => void;
}) {
  return (
    <article
      className="rounded-3xl border p-5 transition hover:border-violet-500/30"
      style={{
        backgroundColor:
          "var(--background-card)",
        borderColor: "var(--border)",
        color: "var(--foreground)",
      }}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onOpen}
          className="min-w-0 flex-1 text-left"
        >
          <div className="flex items-center gap-2">
            <Archive
              size={18}
              className="shrink-0 text-violet-500"
            />

            <h2 className="truncate text-lg font-bold">
              {memory.title}
            </h2>
          </div>

          <p
            className="mt-2 line-clamp-2 text-sm leading-6"
            style={{
              color:
                "var(--foreground-muted)",
            }}
          >
            {memory.summary ||
              memory.content ||
              "Sem descrição."}
          </p>

          <p
            className="mt-3 text-xs"
            style={{
              color:
                "var(--foreground-muted)",
            }}
          >
            Arquivada em{" "}
            {formatMemoryDate(memory)}
          </p>
        </button>

        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={onRestore}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold text-emerald-500 transition hover:bg-emerald-500/10"
            style={{
              borderColor: "var(--border)",
            }}
          >
            <RotateCcw size={17} />
            Restaurar
          </button>

          <button
            type="button"
            onClick={onDelete}
            className="flex h-10 w-10 items-center justify-center rounded-xl border text-red-500 transition hover:bg-red-500/10"
            style={{
              borderColor: "var(--border)",
            }}
            aria-label="Excluir memória"
            title="Excluir memória"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}

function compareMemories(
  first: Memory,
  second: Memory,
  sort: MemorySortOption
): number {
  if (sort === "title-asc") {
    return first.title.localeCompare(
      second.title,
      "pt-BR"
    );
  }

  if (sort === "title-desc") {
    return second.title.localeCompare(
      first.title,
      "pt-BR"
    );
  }

  const firstTimestamp =
    getMemoryTimestamp(first);

  const secondTimestamp =
    getMemoryTimestamp(second);

  if (sort === "oldest") {
    return (
      firstTimestamp -
      secondTimestamp
    );
  }

  return (
    secondTimestamp -
    firstTimestamp
  );
}

function getMemoryTimestamp(
  memory: Memory
): number {
  const value =
    memory.updated_at ||
    memory.created_at;

  const timestamp =
    new Date(value).getTime();

  return Number.isNaN(timestamp)
    ? 0
    : timestamp;
}

function normalizeText(
  value: string
): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function formatMemoryDate(
  memory: Memory
): string {
  const value =
    memory.updated_at ||
    memory.created_at;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "data indisponível";
  }

  return new Intl.DateTimeFormat(
    "pt-BR",
    {
      dateStyle: "short",
      timeStyle: "short",
    }
  ).format(date);
}