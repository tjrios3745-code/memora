"use client";

import {
  Archive,
  FileAudio,
  FileImage,
  FileText,
  FolderOpen,
  Heart,
  Sparkles,
  Video,
} from "lucide-react";

type StatisticsProps = {
  totalMemories?: number;
  favoriteMemories?: number;
  archivedMemories?: number;
  totalDocuments?: number;
  totalImages?: number;
  totalAudios?: number;
  totalVideos?: number;
  totalCategories?: number;

  /*
   * Permite manter compatibilidade caso o Dashboard
   * já envie propriedades adicionais.
   */
  [key: string]: unknown;
};

type StatisticItem = {
  label: string;
  value: number;
  description: string;
  icon: React.ReactNode;
  accentClass: string;
  iconClass: string;
};

export default function Statistics(
  props: StatisticsProps
) {
  const totalMemories = getNumber(props, [
    "totalMemories",
    "memories",
    "memoriesCount",
    "total",
  ]);

  const favoriteMemories = getNumber(props, [
    "favoriteMemories",
    "favorites",
    "favoritesCount",
  ]);

  const archivedMemories = getNumber(props, [
    "archivedMemories",
    "archived",
    "archivedCount",
  ]);

  const totalDocuments = getNumber(props, [
    "totalDocuments",
    "documents",
    "documentsCount",
  ]);

  const totalImages = getNumber(props, [
    "totalImages",
    "images",
    "photos",
    "imagesCount",
    "photosCount",
  ]);

  const totalAudios = getNumber(props, [
    "totalAudios",
    "audios",
    "audiosCount",
  ]);

  const totalVideos = getNumber(props, [
    "totalVideos",
    "videos",
    "videosCount",
  ]);

  const totalCategories = getNumber(props, [
    "totalCategories",
    "categories",
    "categoriesCount",
  ]);

  const primaryStatistics: StatisticItem[] = [
    {
      label: "Memórias",
      value: totalMemories,
      description: "Registros guardados",
      icon: <Sparkles size={20} />,
      accentClass:
        "from-violet-500/20 via-violet-500/5 to-transparent",
      iconClass:
        "bg-violet-500/15 text-violet-300",
    },
    {
      label: "Favoritas",
      value: favoriteMemories,
      description: "Marcadas como importantes",
      icon: <Heart size={20} />,
      accentClass:
        "from-rose-500/20 via-rose-500/5 to-transparent",
      iconClass:
        "bg-rose-500/15 text-rose-300",
    },
    {
      label: "Arquivadas",
      value: archivedMemories,
      description: "Guardadas no arquivo",
      icon: <Archive size={20} />,
      accentClass:
        "from-slate-500/20 via-slate-500/5 to-transparent",
      iconClass:
        "bg-slate-500/15 text-slate-300",
    },
    {
      label: "Categorias",
      value: totalCategories,
      description: "Áreas organizadas",
      icon: <FolderOpen size={20} />,
      accentClass:
        "from-amber-500/20 via-amber-500/5 to-transparent",
      iconClass:
        "bg-amber-500/15 text-amber-300",
    },
  ];

  const fileStatistics = [
    {
      label: "Documentos",
      value: totalDocuments,
      icon: <FileText size={18} />,
    },
    {
      label: "Fotos",
      value: totalImages,
      icon: <FileImage size={18} />,
    },
    {
      label: "Áudios",
      value: totalAudios,
      icon: <FileAudio size={18} />,
    },
    {
      label: "Vídeos",
      value: totalVideos,
      icon: <Video size={18} />,
    },
  ];

  const totalFiles =
    totalDocuments +
    totalImages +
    totalAudios +
    totalVideos;

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-violet-300">
            Visão geral
          </p>

          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
            Sua memória em números
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            Acompanhe tudo o que está guardado no
            Memora.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-xs text-zinc-400">
          <Sparkles
            size={14}
            className="text-violet-300"
          />

          {formatNumber(totalMemories)} registros
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {primaryStatistics.map((item) => (
          <StatisticCard
            key={item.label}
            item={item}
          />
        ))}
      </div>

      <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 shadow-xl shadow-black/10">
        <div className="flex flex-col gap-4 border-b border-zinc-800 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-white">
              Biblioteca de arquivos
            </p>

            <p className="mt-1 text-sm text-zinc-500">
              Documentos e mídias vinculados às suas
              memórias.
            </p>
          </div>

          <div className="rounded-xl border border-violet-500/15 bg-violet-500/10 px-4 py-2">
            <p className="text-xs text-violet-300">
              Total de arquivos
            </p>

            <p className="mt-0.5 text-lg font-bold text-white">
              {formatNumber(totalFiles)}
            </p>
          </div>
        </div>

        <div className="grid divide-y divide-zinc-800 sm:grid-cols-2 sm:divide-x sm:divide-y-0 xl:grid-cols-4">
          {fileStatistics.map((item, index) => (
            <div
              key={item.label}
              className={`group flex items-center gap-4 p-5 transition hover:bg-white/[0.025] ${
                index === 2
                  ? "sm:border-l-0 xl:border-l"
                  : ""
              }`}
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-950 text-violet-300 transition group-hover:border-violet-500/20 group-hover:bg-violet-500/10">
                {item.icon}
              </div>

              <div className="min-w-0">
                <p className="text-2xl font-bold text-white">
                  {formatNumber(item.value)}
                </p>

                <p className="mt-1 text-sm text-zinc-500">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatisticCard({
  item,
}: {
  item: StatisticItem;
}) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-500/25 hover:shadow-[0_22px_60px_rgba(139,92,246,0.10)]">
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accentClass} opacity-70`}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-2xl ${item.iconClass}`}
          >
            {item.icon}
          </div>

          <span className="rounded-full border border-zinc-800 bg-zinc-950/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
            Total
          </span>
        </div>

        <p className="mt-7 text-3xl font-bold tracking-tight text-white">
          {formatNumber(item.value)}
        </p>

        <p className="mt-2 font-semibold text-zinc-200">
          {item.label}
        </p>

        <p className="mt-1 text-xs leading-5 text-zinc-500">
          {item.description}
        </p>
      </div>
    </article>
  );
}

function getNumber(
  props: StatisticsProps,
  keys: string[]
): number {
  for (const key of keys) {
    const value = props[key];

    if (
      typeof value === "number" &&
      Number.isFinite(value)
    ) {
      return value;
    }

    if (
      typeof value === "string" &&
      value.trim() !== ""
    ) {
      const parsed = Number(value);

      if (Number.isFinite(parsed)) {
        return parsed;
      }
    }
  }

  return 0;
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    notation: value >= 10000 ? "compact" : "standard",
    maximumFractionDigits: 1,
  }).format(value);
}