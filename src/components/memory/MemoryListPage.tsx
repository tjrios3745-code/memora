"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Archive,
  CalendarDays,
  FileText,
  Pencil,
  Plus,
  RotateCcw,
  Star,
  Trash2,
} from "lucide-react";

import AppLayout from "@/components/layout/AppLayout";
import EmptyState from "@/components/memory/EmptyState";
import LoadingGrid from "@/components/memory/LoadingGrid";
import SearchBar from "@/components/memory/SearchBar";

import ViewModeSwitcher, {
  type MemoryViewMode,
} from "@/components/memory/ViewModeSwitcher";

import EditMemoryModal from "@/components/memory/editor/EditMemoryModal";
import NewMemoryModal from "@/components/memory/editor/NewMemoryModal";

import type {
  MemoryFormData,
} from "@/components/memory/editor/MemoryEditor";

import {
  uploadAndRegisterMemoryFile,
} from "@/services/fileService";

import { useAuth } from "@/hooks/useAuth";

import {
  type MemoryCollectionType,
  useMemoryCollection,
} from "@/hooks/useMemoryCollection";

import {
  archiveMemory,
  createMemory,
  deleteMemory,
  favoriteMemory,
  restoreMemory,
  updateMemory,
} from "@/services/memoryService";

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
    accent: string;
  }
> = {
  all: {
    title: "Memórias",
    label: "Todas as memórias",
    heading: "Organize tudo o que importa",
    description:
      "Consulte e gerencie todas as suas memórias.",
    emptyTitle: "Você ainda não possui memórias",
    emptyDescription:
      "Crie sua primeira memória para começar a organizar suas informações.",
    accent: "text-blue-400",
  },

  favorites: {
    title: "Favoritas",
    label: "Memórias favoritas",
    heading: "Tudo o que você marcou como importante",
    description:
      "Encontre rapidamente suas memórias favoritas.",
    emptyTitle: "Você ainda não possui favoritas",
    emptyDescription:
      "Marque uma memória com a estrela para encontrá-la nesta página.",
    accent: "text-yellow-400",
  },

  recent: {
    title: "Recentes",
    label: "Memórias recentes",
    heading: "Continue de onde parou",
    description:
      "Veja as memórias abertas mais recentemente.",
    emptyTitle: "Nenhuma memória recente",
    emptyDescription:
      "Abra uma memória para que ela apareça nesta página.",
    accent: "text-cyan-400",
  },

  archived: {
    title: "Arquivadas",
    label: "Memórias arquivadas",
    heading: "Informações guardadas com segurança",
    description:
      "Restaure ou exclua permanentemente suas memórias arquivadas.",
    emptyTitle: "Nenhuma memória arquivada",
    emptyDescription:
      "Quando você arquivar uma memória, ela aparecerá nesta página.",
    accent: "text-slate-400",
  },
};

export default function MemoryListPage({
  type,
}: MemoryListPageProps) {
  const { user } = useAuth();

  const {
    memories,
    loading,
    errorMessage,
    reload,
  } = useMemoryCollection(type);

  const [search, setSearch] = useState("");

  const [newMemoryModalOpen, setNewMemoryModalOpen] =
    useState(false);

  const [editingMemory, setEditingMemory] =
    useState<Memory | null>(null);

  const [viewMode, setViewMode] =
    useState<MemoryViewMode>("grid");

  const settings = pageSettings[type];

  useEffect(() => {
    const savedViewMode = window.localStorage.getItem(
      "memora-memory-view"
    ) as MemoryViewMode | null;

    if (
      savedViewMode === "grid" ||
      savedViewMode === "list" ||
      savedViewMode === "details" ||
      savedViewMode === "compact"
    ) {
      setViewMode(savedViewMode);
    }
  }, []);

  function handleViewModeChange(
    mode: MemoryViewMode
  ): void {
    setViewMode(mode);

    window.localStorage.setItem(
      "memora-memory-view",
      mode
    );
  }

  const filteredMemories = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) {
      return memories;
    }

    return memories.filter((memory) => {
      const title =
        memory.title?.toLowerCase() ?? "";

      const summary =
        memory.summary?.toLowerCase() ?? "";

      const content =
        memory.content?.toLowerCase() ?? "";

      const category =
        memory.category?.toLowerCase() ?? "";

      const tags = memory.tags ?? [];

      return (
        title.includes(term) ||
        summary.includes(term) ||
        content.includes(term) ||
        category.includes(term) ||
        tags.some((tag) =>
          tag.toLowerCase().includes(term)
        )
      );
    });
  }, [memories, search]);

async function handleCreateMemory(
  data: MemoryFormData
): Promise<void> {
  if (!user) {
    throw new Error(
      "Sua sessão não foi encontrada."
    );
  }

  const createdMemory =
    await createMemory({
      user_id: user.id,
      title: data.title,
      summary: data.summary,
      content: data.content,
      favorite: false,
      archived: false,
      category: data.category,
      tags: data.tags,
      last_opened: null,
    });

  const failedUploads: string[] = [];

  for (const file of data.files) {
    try {
      await uploadAndRegisterMemoryFile({
        file,
        userId: user.id,
        memoryId: createdMemory.id,
      });
    } catch (error) {
      console.error(error);

      failedUploads.push(file.name);
    }
  }

  setNewMemoryModalOpen(false);

  await reload();

  if (failedUploads.length > 0) {
    alert(
      `A memória foi criada, porém alguns arquivos não puderam ser enviados:\n\n${failedUploads.join(
        "\n"
      )}`
    );
  }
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
    for (const file of data.files) {
      try {
        await uploadAndRegisterMemoryFile({
          file,
          userId: user.id,
          memoryId: id,
        });
      } catch (error) {
        console.error(error);

        failedUploads.push(file.name);
      }
    }
  }

  setEditingMemory(null);

  await reload();

  if (failedUploads.length > 0) {
    alert(
      `A memória foi atualizada, porém alguns arquivos falharam:\n\n${failedUploads.join(
        "\n"
      )}`
    );
  }
}

  async function handleFavorite(
    memory: Memory
  ): Promise<void> {
    const { error } = await favoriteMemory(
      memory.id,
      !memory.favorite
    );

    if (error) {
      alert(error.message);
      return;
    }

    await reload();
  }

  async function handleArchive(
    memory: Memory
  ): Promise<void> {
    const confirmed = window.confirm(
      `Arquivar a memória “${memory.title}”?`
    );

    if (!confirmed) {
      return;
    }

    const { error } = await archiveMemory(
      memory.id
    );

    if (error) {
      alert(error.message);
      return;
    }

    await reload();
  }

  async function handleRestore(
    memory: Memory
  ): Promise<void> {
    const { error } = await restoreMemory(
      memory.id
    );

    if (error) {
      alert(error.message);
      return;
    }

    await reload();
  }

  async function handleDelete(
    memory: Memory
  ): Promise<void> {
    const confirmed = window.confirm(
      `Excluir permanentemente a memória “${memory.title}”?`
    );

    if (!confirmed) {
      return;
    }

    const { error } = await deleteMemory(
      memory.id
    );

    if (error) {
      alert(error.message);
      return;
    }

    await reload();
}

   return (
    <AppLayout title={settings.title}>
      <div className="space-y-6">
        <section className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-xl shadow-slate-950/20 backdrop-blur-xl">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p
                  className={`text-sm font-semibold ${settings.accent}`}
                >
                  {settings.label}
                </p>

                <h1 className="mt-2 text-3xl font-bold text-white">
                  {settings.heading}
                </h1>

                <p className="mt-2 text-sm text-slate-400">
                  {settings.description}
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  {memories.length}{" "}
                  {memories.length === 1
                    ? "memória encontrada"
                    : "memórias encontradas"}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <ViewModeSwitcher
                  value={viewMode}
                  onChange={handleViewModeChange}
                />

                {type === "all" && (
                  <button
                    type="button"
                    onClick={() =>
                      setNewMemoryModalOpen(true)
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-500"
                  >
                    <Plus size={18} />
                    Nova memória
                  </button>
                )}
              </div>
            </div>

            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder={`Pesquisar em ${settings.title.toLowerCase()}...`}
            />
          </div>
        </section>

        {errorMessage && (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4 text-sm text-red-300">
            {errorMessage}
          </div>
        )}

        {loading ? (
          <LoadingGrid />
        ) : filteredMemories.length === 0 ? (
          <EmptyState
            title={
              search.trim()
                ? "Nenhuma memória encontrada"
                : settings.emptyTitle
            }
            description={
              search.trim()
                ? "Tente pesquisar usando outros termos."
                : settings.emptyDescription
            }
            actionLabel={
              type === "all" && !search.trim()
                ? "Criar primeira memória"
                : undefined
            }
            onAction={
              type === "all" && !search.trim()
                ? () => setNewMemoryModalOpen(true)
                : undefined
            }
          />
        ) : (
          <div className={getContainerClass(viewMode)}>
            {filteredMemories.map((memory) => (
              <MemoryViewCard
                key={memory.id}
                memory={memory}
                viewMode={viewMode}
                archivedPage={type === "archived"}
                onEdit={() =>
                  setEditingMemory(memory)
                }
                onFavorite={() =>
                  handleFavorite(memory)
                }
                onArchive={() =>
                  handleArchive(memory)
                }
                onRestore={() =>
                  handleRestore(memory)
                }
                onDelete={() =>
                  handleDelete(memory)
                }
              />
            ))}
          </div>
        )}
      </div>

      {type === "all" && (
        <NewMemoryModal
          open={newMemoryModalOpen}
          onClose={() =>
            setNewMemoryModalOpen(false)
          }
          onSave={handleCreateMemory}
        />
      )}

      <EditMemoryModal
        open={editingMemory !== null}
        memory={editingMemory}
        onClose={() => setEditingMemory(null)}
        onSave={handleUpdateMemory}
      />
    </AppLayout>
  );
}

function getContainerClass(
  viewMode: MemoryViewMode
): string {
  if (viewMode === "list") {
    return "space-y-3";
  }

  if (viewMode === "details") {
    return "space-y-4";
  }

  if (viewMode === "compact") {
    return "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4";
  }

  return "grid gap-5 md:grid-cols-2 xl:grid-cols-3";
}

type MemoryViewCardProps = {
  memory: Memory;
  viewMode: MemoryViewMode;
  archivedPage: boolean;
  onEdit: () => void;
  onFavorite: () => void;
  onArchive: () => void;
  onRestore: () => void;
  onDelete: () => void;
};

function MemoryViewCard({
  memory,
  viewMode,
  archivedPage,
  onEdit,
  onFavorite,
  onArchive,
  onRestore,
  onDelete,
}: MemoryViewCardProps) {
  const cardProps = {
    memory,
    archivedPage,
    onEdit,
    onFavorite,
    onArchive,
    onRestore,
    onDelete,
  };

  if (viewMode === "list") {
    return <ListMemoryCard {...cardProps} />;
  }

  if (viewMode === "details") {
    return <DetailedMemoryCard {...cardProps} />;
  }

  if (viewMode === "compact") {
    return <CompactMemoryCard {...cardProps} />;
  }

  return <GridMemoryCard {...cardProps} />;
}

type CardProps = Omit<
  MemoryViewCardProps,
  "viewMode"
>;

function GridMemoryCard({
  memory,
  archivedPage,
  onEdit,
  onFavorite,
  onArchive,
  onRestore,
  onDelete,
}: CardProps) {
  const date = formatMemoryDate(memory);

  return (
    <article className="group flex min-h-72 flex-col rounded-3xl border border-slate-800 bg-slate-900/60 p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-500/35 hover:shadow-[0_24px_70px_rgba(37,99,235,0.12)]">
      <CardHeader
        memory={memory}
        archivedPage={archivedPage}
        onFavorite={onFavorite}
      />

      <h2 className="mt-5 line-clamp-2 text-xl font-bold text-white">
        {memory.title}
      </h2>

      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">
        {getMemoryDescription(memory)}
      </p>

      <MemoryTags memory={memory} />

      <div className="mt-auto border-t border-slate-800 pt-4">
        <p className="text-xs text-slate-500">
          {memory.last_opened
            ? `Aberta em ${date}`
            : `Atualizada em ${date}`}
        </p>

        <CardActions
          archivedPage={archivedPage}
          onEdit={onEdit}
          onArchive={onArchive}
          onRestore={onRestore}
          onDelete={onDelete}
        />
      </div>
    </article>
  );
}
function ListMemoryCard({
  memory,
  archivedPage,
  onEdit,
  onFavorite,
  onArchive,
  onRestore,
  onDelete,
}: CardProps) {
  return (
    <article className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 transition hover:border-blue-500/35">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
        <FileText size={20} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h2 className="truncate font-bold text-white">
            {memory.title}
          </h2>

          {memory.favorite && (
            <Star
              size={15}
              className="shrink-0 fill-yellow-400 text-yellow-400"
            />
          )}
        </div>

        <p className="mt-1 truncate text-sm text-slate-400">
          {getMemoryDescription(memory)}
        </p>
      </div>

      {memory.category && (
        <span className="hidden rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs text-blue-300 lg:inline-flex">
          {memory.category}
        </span>
      )}

      <p className="hidden shrink-0 text-xs text-slate-500 xl:block">
        {formatMemoryDate(memory)}
      </p>

      {!archivedPage && (
        <button
          type="button"
          onClick={onFavorite}
          aria-label={
            memory.favorite
              ? "Remover dos favoritos"
              : "Adicionar aos favoritos"
          }
          className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-800 hover:text-yellow-400"
        >
          <Star
            size={17}
            className={
              memory.favorite
                ? "fill-yellow-400 text-yellow-400"
                : ""
            }
          />
        </button>
      )}

      <InlineActions
        archivedPage={archivedPage}
        onEdit={onEdit}
        onArchive={onArchive}
        onRestore={onRestore}
        onDelete={onDelete}
      />
    </article>
  );
}

function DetailedMemoryCard({
  memory,
  archivedPage,
  onEdit,
  onFavorite,
  onArchive,
  onRestore,
  onDelete,
}: CardProps) {
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-blue-500/35">
      <div className="grid gap-5 lg:grid-cols-[1fr_180px_auto] lg:items-center">
        <div className="flex min-w-0 gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
            <FileText size={21} />
          </div>

          <div className="min-w-0">
            <h2 className="text-lg font-bold text-white">
              {memory.title}
            </h2>

            <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-400">
              {getMemoryDescription(memory)}
            </p>

            <MemoryTags memory={memory} />
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-slate-500">
            <CalendarDays size={15} />
            {formatMemoryDate(memory)}
          </div>

          <p className="text-xs text-slate-600">
            {memory.last_opened
              ? "Última abertura"
              : "Última atualização"}
          </p>
        </div>

        <div className="flex items-center justify-end gap-2">
          {!archivedPage && (
            <button
              type="button"
              onClick={onFavorite}
              aria-label={
                memory.favorite
                  ? "Remover dos favoritos"
                  : "Adicionar aos favoritos"
              }
              className="rounded-xl border border-slate-700 p-2.5 text-slate-400 transition hover:text-yellow-400"
            >
              <Star
                size={17}
                className={
                  memory.favorite
                    ? "fill-yellow-400 text-yellow-400"
                    : ""
                }
              />
            </button>
          )}

          <InlineActions
            archivedPage={archivedPage}
            onEdit={onEdit}
            onArchive={onArchive}
            onRestore={onRestore}
            onDelete={onDelete}
          />
        </div>
      </div>
    </article>
  );
}

function CompactMemoryCard({
  memory,
  archivedPage,
  onEdit,
  onFavorite,
  onArchive,
  onRestore,
  onDelete,
}: CardProps) {
  return (
    <article className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-4 transition hover:-translate-y-1 hover:border-blue-500/35">
      <CardHeader
        memory={memory}
        archivedPage={archivedPage}
        onFavorite={onFavorite}
        compact
      />

      <h2 className="mt-4 truncate font-bold text-white">
        {memory.title}
      </h2>

      <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-slate-500">
        {getMemoryDescription(memory)}
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3">
        <span className="truncate text-[11px] text-slate-600">
          {formatMemoryDate(memory)}
        </span>

        <InlineActions
          archivedPage={archivedPage}
          onEdit={onEdit}
          onArchive={onArchive}
          onRestore={onRestore}
          onDelete={onDelete}
          compact
        />
      </div>
    </article>
  );
}

function CardHeader({
  memory,
  archivedPage,
  onFavorite,
  compact = false,
}: {
  memory: Memory;
  archivedPage: boolean;
  onFavorite: () => void;
  compact?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div
        className={`flex items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 ${
          compact
            ? "h-9 w-9"
            : "h-11 w-11"
        }`}
      >
        <FileText size={compact ? 17 : 20} />
      </div>

      {!archivedPage && (
        <button
          type="button"
          onClick={onFavorite}
          aria-label={
            memory.favorite
              ? "Remover dos favoritos"
              : "Adicionar aos favoritos"
          }
          className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-800 hover:text-yellow-400"
        >
          <Star
            size={compact ? 16 : 18}
            className={
              memory.favorite
                ? "fill-yellow-400 text-yellow-400"
                : ""
            }
          />
        </button>
      )}
    </div>
  );
}

function MemoryTags({
  memory,
}: {
  memory: Memory;
}) {
  const tags = memory.tags ?? [];

  if (!memory.category && tags.length === 0) {
    return null;
  }

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {memory.category && (
        <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
          {memory.category}
        </span>
      )}

      {tags.slice(0, 3).map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-slate-700 bg-slate-950/60 px-3 py-1 text-xs text-slate-400"
        >
          #{tag}
        </span>
      ))}
    </div>
  );
}
function CardActions({
  archivedPage,
  onEdit,
  onArchive,
  onRestore,
  onDelete,
}: {
  archivedPage: boolean;
  onEdit: () => void;
  onArchive: () => void;
  onRestore: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="mt-4 flex justify-end gap-2">
      <InlineActions
        archivedPage={archivedPage}
        onEdit={onEdit}
        onArchive={onArchive}
        onRestore={onRestore}
        onDelete={onDelete}
      />
    </div>
  );
}

function InlineActions({
  archivedPage,
  onEdit,
  onArchive,
  onRestore,
  onDelete,
  compact = false,
}: {
  archivedPage: boolean;
  onEdit: () => void;
  onArchive: () => void;
  onRestore: () => void;
  onDelete: () => void;
  compact?: boolean;
}) {
  const buttonClass = compact
    ? "rounded-lg border border-slate-700 p-1.5"
    : "rounded-xl border border-slate-700 p-2.5";

  return (
    <div className="flex shrink-0 gap-2">
      {!archivedPage && (
        <button
          type="button"
          onClick={onEdit}
          aria-label="Editar memória"
          title="Editar memória"
          className={`${buttonClass} text-slate-400 transition hover:border-cyan-500/30 hover:bg-cyan-500/10 hover:text-cyan-300`}
        >
          <Pencil size={compact ? 15 : 17} />
        </button>
      )}

      {archivedPage ? (
        <button
          type="button"
          onClick={onRestore}
          aria-label="Restaurar memória"
          title="Restaurar memória"
          className={`${buttonClass} text-slate-400 transition hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-300`}
        >
          <RotateCcw size={compact ? 15 : 17} />
        </button>
      ) : (
        <button
          type="button"
          onClick={onArchive}
          aria-label="Arquivar memória"
          title="Arquivar memória"
          className={`${buttonClass} text-slate-400 transition hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-300`}
        >
          <Archive size={compact ? 15 : 17} />
        </button>
      )}

      <button
        type="button"
        onClick={onDelete}
        aria-label="Excluir memória"
        title="Excluir memória"
        className={`${buttonClass} text-slate-400 transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-300`}
      >
        <Trash2 size={compact ? 15 : 17} />
      </button>
    </div>
  );
}

function getMemoryDescription(
  memory: Memory
): string {
  return (
    memory.summary ||
    memory.content ||
    "Sem descrição."
  );
}

function formatMemoryDate(
  memory: Memory
): string {
  const value =
    memory.last_opened ||
    memory.updated_at ||
    memory.created_at;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Data indisponível";
  }

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(date);
}