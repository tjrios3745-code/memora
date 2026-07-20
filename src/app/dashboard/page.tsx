"use client";

import { useMemo, useState } from "react";

import {
  Archive,
  ArrowRight,
  Brain,
  Clock3,
  FileText,
  Lightbulb,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";

import Link from "next/link";

import AppLayout from "@/components/layout/AppLayout";
import WelcomeCard from "@/components/dashboard/WelcomeCard";

import RecentMemories from "@/components/dashboard/sections/RecentMemories";

import NewMemoryModal from "@/components/memory/editor/NewMemoryModal";

import type {
  MemoryFormData,
} from "@/components/memory/editor/MemoryEditor";

import { useAuth } from "@/hooks/useAuth";
import { useMemories } from "@/hooks/useMemories";

import { createMemory } from "@/services/memoryService";

import {
  uploadAndRegisterMemoryFile,
} from "@/services/fileService";

export default function Dashboard() {
  const { user } = useAuth();

  const {
    memories,
    loading,
    reload,
  } = useMemories();

  const [openModal, setOpenModal] =
    useState(false);

  const activeMemories = useMemo(
    () =>
      memories.filter(
        (memory) => !memory.archived
      ),
    [memories]
  );

  const total = activeMemories.length;

  const favorites = useMemo(
    () =>
      activeMemories.filter(
        (memory) => memory.favorite
      ).length,
    [activeMemories]
  );

  const archived = useMemo(
    () =>
      memories.filter(
        (memory) => memory.archived
      ).length,
    [memories]
  );

  const recentMemories = useMemo(
    () =>
      [...activeMemories]
        .sort((first, second) => {
          const firstDate = new Date(
            first.updated_at ||
              first.created_at
          ).getTime();

          const secondDate = new Date(
            second.updated_at ||
              second.created_at
          ).getTime();

          return secondDate - firstDate;
        })
        .slice(0, 4),
    [activeMemories]
  );

  const categorizedMemories = useMemo(
    () =>
      activeMemories.filter(
        (memory) =>
          Boolean(memory.category?.trim())
      ).length,
    [activeMemories]
  );

  const memoriesWithTags = useMemo(
    () =>
      activeMemories.filter(
        (memory) =>
          Array.isArray(memory.tags) &&
          memory.tags.length > 0
      ).length,
    [activeMemories]
  );

  const uncategorizedMemories =
    total - categorizedMemories;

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
        console.error(
          `Erro ao enviar ${file.name}:`,
          error
        );

        failedUploads.push(file.name);
      }
    }

    await reload();

    setOpenModal(false);

    if (failedUploads.length > 0) {
      window.alert(
        `A memória foi criada, mas alguns arquivos não puderam ser enviados:\n\n${failedUploads.join(
          "\n"
        )}`
      );
    }
  }

  return (
    <AppLayout title="Início">
      <div className="space-y-8">
<WelcomeCard
  totalMemories={total}
  favoriteMemories={favorites}
  onNewMemory={() => setOpenModal(true)}
/>

        <DashboardStatistics
          total={total}
          favorites={favorites}
          recent={recentMemories.length}
          archived={archived}
        />

        <section className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
          <div className="min-w-0">
            {loading ? (
              <RecentMemoriesSkeleton />
            ) : (
              <RecentMemories
                memories={recentMemories}
              />
            )}
          </div>

          <div className="space-y-6">
            <TodayCard
              total={total}
              favorites={favorites}
              categorized={categorizedMemories}
              tagged={memoriesWithTags}
            />

            <InsightCard
              total={total}
              uncategorized={
                uncategorizedMemories
              }
            />

            <AICompactCard
              totalMemories={total}
            />
          </div>
        </section>
      </div>

      <NewMemoryModal
        open={openModal}
        onClose={() =>
          setOpenModal(false)
        }
        onSave={handleCreateMemory}
      />
    </AppLayout>
  );
}

type DashboardStatisticsProps = {
  total: number;
  favorites: number;
  recent: number;
  archived: number;
};

function DashboardStatistics({
  total,
  favorites,
  recent,
  archived,
}: DashboardStatisticsProps) {
  const statistics = [
    {
      label: "Memórias",
      value: total,
      description: "Na sua biblioteca",
      icon: <Brain size={23} />,
      iconClass:
        "bg-violet-500/10 text-violet-500",
    },
    {
      label: "Favoritas",
      value: favorites,
      description: "Marcadas como importantes",
      icon: <Star size={23} />,
      iconClass:
        "bg-amber-500/10 text-amber-500",
    },
    {
      label: "Recentes",
      value: recent,
      description: "Continue de onde parou",
      icon: <Clock3 size={23} />,
      iconClass:
        "bg-blue-500/10 text-blue-500",
    },
    {
      label: "Arquivadas",
      value: archived,
      description: "Guardadas no arquivo",
      icon: <Archive size={23} />,
      iconClass:
        "bg-slate-500/10 text-slate-500",
    },
  ];

  return (
    <section>
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-violet-500">
            Visão geral
          </p>

          <h2
            className="mt-1 text-2xl font-bold"
            style={{
              color: "var(--foreground)",
            }}
          >
            Sua memória em números
          </h2>
        </div>

        <Link
          href="/memories"
          className="hidden items-center gap-2 text-sm font-semibold text-violet-500 transition hover:gap-3 sm:flex"
        >
          Ver biblioteca
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => (
          <article
            key={item.label}
            className="group rounded-3xl border p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-500/30 hover:shadow-xl"
            style={{
              backgroundColor:
                "var(--background-card)",
              borderColor: "var(--border)",
              color: "var(--foreground)",
            }}
          >
            <div className="flex items-start justify-between">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.iconClass}`}
              >
                {item.icon}
              </div>

              <TrendingUp
                size={17}
                style={{
                  color:
                    "var(--foreground-muted)",
                }}
              />
            </div>

            <p className="mt-6 text-3xl font-bold">
              {item.value}
            </p>

            <p className="mt-2 font-semibold">
              {item.label}
            </p>

            <p
              className="mt-1 text-xs leading-5"
              style={{
                color:
                  "var(--foreground-muted)",
              }}
            >
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

type TodayCardProps = {
  total: number;
  favorites: number;
  categorized: number;
  tagged: number;
};

function TodayCard({
  total,
  favorites,
  categorized,
  tagged,
}: TodayCardProps) {
  const items = [
    {
      label: "Memórias armazenadas",
      value: total,
    },
    {
      label: "Favoritas",
      value: favorites,
    },
    {
      label: "Com categoria",
      value: categorized,
    },
    {
      label: "Com tags",
      value: tagged,
    },
  ];

  return (
    <section
      className="rounded-3xl border p-6"
      style={{
        backgroundColor:
          "var(--background-card)",
        borderColor: "var(--border)",
        color: "var(--foreground)",
      }}
    >
      <p className="text-sm font-semibold text-violet-500">
        Hoje no Memora
      </p>

      <h2 className="mt-1 text-2xl font-bold">
        Sua central de memória
      </h2>

      <p
        className="mt-2 text-sm leading-6"
        style={{
          color: "var(--foreground-muted)",
        }}
      >
        Um resumo rápido da organização da sua
        biblioteca.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border p-4"
            style={{
              backgroundColor:
                "var(--background-secondary)",
              borderColor: "var(--border)",
            }}
          >
            <p className="text-2xl font-bold">
              {item.value}
            </p>

            <p
              className="mt-1 text-xs"
              style={{
                color:
                  "var(--foreground-muted)",
              }}
            >
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function InsightCard({
  total,
  uncategorized,
}: {
  total: number;
  uncategorized: number;
}) {
  const message =
    total === 0
      ? "Crie sua primeira memória para começar a construir sua segunda memória."
      : uncategorized > 0
        ? `${uncategorized} ${
            uncategorized === 1
              ? "memória ainda não possui categoria"
              : "memórias ainda não possuem categoria"
          }. Organizar esses registros facilitará futuras buscas.`
        : "Todas as suas memórias possuem categoria. Sua biblioteca está bem organizada.";

  return (
    <section
      className="relative overflow-hidden rounded-3xl border p-6"
      style={{
        backgroundColor:
          "var(--background-card)",
        borderColor: "var(--border)",
        color: "var(--foreground)",
      }}
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="relative">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500">
          <Lightbulb size={21} />
        </div>

        <p className="mt-5 text-sm font-semibold text-amber-500">
          Insight de organização
        </p>

        <p
          className="mt-2 text-sm leading-7"
          style={{
            color:
              "var(--foreground-muted)",
          }}
        >
          {message}
        </p>

        <Link
          href="/memories"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-500 transition hover:gap-3"
        >
          Organizar biblioteca
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

function AICompactCard({
  totalMemories,
}: {
  totalMemories: number;
}) {
  return (
    <section
      className="relative overflow-hidden rounded-3xl border p-6"
      style={{
        backgroundColor:
          "var(--background-card)",
        borderColor: "var(--border)",
        color: "var(--foreground)",
      }}
    >
      <div className="pointer-events-none absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-violet-500/15 blur-3xl" />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-500">
            <Sparkles size={21} />
          </div>

          <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-500">
            Em desenvolvimento
          </span>
        </div>

        <h2 className="mt-5 text-xl font-bold">
          Memora AI
        </h2>

        <p
          className="mt-2 text-sm leading-6"
          style={{
            color:
              "var(--foreground-muted)",
          }}
        >
          Sua base possui {totalMemories}{" "}
          {totalMemories === 1
            ? "memória"
            : "memórias"}{" "}
          pronta para futuras conversas com a
          inteligência artificial.
        </p>

        <Link
          href="/ai"
          className="mt-5 inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-violet-500"
          style={{
            borderColor: "var(--border)",
          }}
        >
          Conhecer o Memora AI
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

function RecentMemoriesSkeleton() {
  return (
    <section className="space-y-4">
      <div
        className="h-8 w-72 animate-pulse rounded-xl"
        style={{
          backgroundColor:
            "var(--background-secondary)",
        }}
      />

      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="h-40 animate-pulse rounded-3xl border"
          style={{
            backgroundColor:
              "var(--background-card)",
            borderColor: "var(--border)",
          }}
        />
      ))}
    </section>
  );
}