"use client";

import {
  Filter,
  Grid2X2,
  List,
  Plus,
  Search,
  Star,
  X,
} from "lucide-react";

export type MemorySortOption =
  | "recent"
  | "oldest"
  | "title-asc"
  | "title-desc";

export type MemoryDisplayMode =
  | "grid"
  | "list";

type MemoryToolbarProps = {
  search: string;
  onSearchChange: (value: string) => void;

  category: string;
  onCategoryChange: (value: string) => void;
  categories: string[];

  favoritesOnly: boolean;
  onFavoritesOnlyChange: (value: boolean) => void;

  sort: MemorySortOption;
  onSortChange: (value: MemorySortOption) => void;

  displayMode: MemoryDisplayMode;
  onDisplayModeChange: (
    value: MemoryDisplayMode
  ) => void;

  resultCount: number;
  totalCount: number;

  onNewMemory?: () => void;
  showNewMemory?: boolean;
};

export default function MemoryToolbar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
  favoritesOnly,
  onFavoritesOnlyChange,
  sort,
  onSortChange,
  displayMode,
  onDisplayModeChange,
  resultCount,
  totalCount,
  onNewMemory,
  showNewMemory = true,
}: MemoryToolbarProps) {
  const filtersActive =
    Boolean(search.trim()) ||
    Boolean(category) ||
    favoritesOnly;

  function clearFilters(): void {
    onSearchChange("");
    onCategoryChange("");
    onFavoritesOnlyChange(false);
  }

  return (
    <section
      className="rounded-3xl border p-4 shadow-sm sm:p-5"
      style={{
        backgroundColor:
          "var(--background-card)",
        borderColor: "var(--border)",
        color: "var(--foreground)",
      }}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative min-w-0 flex-1">
            <Search
              size={19}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-violet-500"
            />

            <input
              type="search"
              value={search}
              onChange={(event) =>
                onSearchChange(
                  event.target.value
                )
              }
              placeholder="Pesquisar por título, conteúdo, categoria ou tag..."
              aria-label="Pesquisar memórias"
              className="h-12 w-full rounded-2xl border bg-transparent pl-12 pr-4 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
              style={{
                backgroundColor:
                  "var(--background-secondary)",
                borderColor: "var(--border)",
                color: "var(--foreground)",
              }}
            />
          </div>

          {showNewMemory && onNewMemory && (
            <button
              type="button"
              onClick={onNewMemory}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              <Plus size={18} />
              Nova memória
            </button>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_auto_auto]">
          <label className="relative">
            <span className="sr-only">
              Filtrar por categoria
            </span>

            <Filter
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-violet-500"
            />

            <select
              value={category}
              onChange={(event) =>
                onCategoryChange(
                  event.target.value
                )
              }
              className="h-11 w-full appearance-none rounded-xl border pl-11 pr-9 text-sm outline-none transition focus:border-violet-500"
              style={{
                backgroundColor:
                  "var(--background-secondary)",
                borderColor: "var(--border)",
                color: "var(--foreground)",
              }}
            >
              <option value="">
                Todas as categorias
              </option>

              {categories.map((item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span className="sr-only">
              Ordenar memórias
            </span>

            <select
              value={sort}
              onChange={(event) =>
                onSortChange(
                  event.target
                    .value as MemorySortOption
                )
              }
              className="h-11 w-full rounded-xl border px-4 text-sm outline-none transition focus:border-violet-500"
              style={{
                backgroundColor:
                  "var(--background-secondary)",
                borderColor: "var(--border)",
                color: "var(--foreground)",
              }}
            >
              <option value="recent">
                Mais recentes
              </option>

              <option value="oldest">
                Mais antigas
              </option>

              <option value="title-asc">
                Título: A–Z
              </option>

              <option value="title-desc">
                Título: Z–A
              </option>
            </select>
          </label>

          <button
            type="button"
            onClick={() =>
              onFavoritesOnlyChange(
                !favoritesOnly
              )
            }
            aria-pressed={favoritesOnly}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition"
            style={{
              backgroundColor: favoritesOnly
                ? "rgba(245, 158, 11, 0.12)"
                : "var(--background-secondary)",
              borderColor: favoritesOnly
                ? "rgba(245, 158, 11, 0.35)"
                : "var(--border)",
              color: favoritesOnly
                ? "#f59e0b"
                : "var(--foreground-muted)",
            }}
          >
            <Star
              size={17}
              className={
                favoritesOnly
                  ? "fill-amber-500"
                  : ""
              }
            />

            Somente favoritas
          </button>

          <div
            className="flex h-11 items-center rounded-xl border p-1"
            style={{
              backgroundColor:
                "var(--background-secondary)",
              borderColor: "var(--border)",
            }}
          >
            <ViewButton
              label="Visualização em grade"
              active={displayMode === "grid"}
              onClick={() =>
                onDisplayModeChange("grid")
              }
            >
              <Grid2X2 size={17} />
            </ViewButton>

            <ViewButton
              label="Visualização em lista"
              active={displayMode === "list"}
              onClick={() =>
                onDisplayModeChange("list")
              }
            >
              <List size={18} />
            </ViewButton>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between"
          style={{
            borderColor: "var(--border)",
          }}
        >
          <p
            className="text-sm"
            style={{
              color: "var(--foreground-muted)",
            }}
          >
            Exibindo{" "}
            <strong
              style={{
                color: "var(--foreground)",
              }}
            >
              {resultCount}
            </strong>{" "}
            de{" "}
            <strong
              style={{
                color: "var(--foreground)",
              }}
            >
              {totalCount}
            </strong>{" "}
            {totalCount === 1
              ? "memória"
              : "memórias"}
          </p>

          {filtersActive && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-2 self-start text-sm font-semibold text-violet-500 transition hover:text-violet-400 sm:self-auto"
            >
              <X size={16} />
              Limpar filtros
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function ViewButton({
  label,
  active,
  onClick,
  children,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-pressed={active}
      className="flex h-9 w-10 items-center justify-center rounded-lg transition"
      style={{
        backgroundColor: active
          ? "var(--background-card)"
          : "transparent",
        color: active
          ? "var(--primary)"
          : "var(--foreground-muted)",
        boxShadow: active
          ? "var(--shadow)"
          : "none",
      }}
    >
      {children}
    </button>
  );
}