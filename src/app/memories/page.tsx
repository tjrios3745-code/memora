"use client";

import { useMemo, useState } from "react";

import AppLayout from "@/components/layout/AppLayout";
import MemoryCard from "@/components/memory/card/MemoryCard";
import NewMemoryModal from "@/components/memory/editor/NewMemoryModal";
import Button from "@/components/ui/button/Button";

import { useAuth } from "@/hooks/useAuth";
import { useMemories } from "@/hooks/useMemories";

import { createMemory } from "@/services/memoryService";

import type { Memory } from "@/types/memory";

type NewMemoryData = {
  title: string;
  summary: string;
  content: string;
};

export default function MemoriesPage() {
  const { user } = useAuth();

  const {
    memories,
    loading,
    reload,
  } = useMemories();

  const [openModal, setOpenModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  /*
   * Normaliza as memórias antigas para o novo tipo oficial.
   * Isso evita erro caso registros antigos ainda não possuam
   * favorite, archived, category, tags ou last_opened.
   */
  const normalizedMemories = useMemo<Memory[]>(() => {
    return memories.map((memory) => {
      const currentMemory = memory as Partial<Memory> & {
        id: string;
        title: string;
      };

      return {
        id: currentMemory.id,
        user_id: currentMemory.user_id ?? user?.id ?? "",

        title: currentMemory.title,
        summary: currentMemory.summary ?? "",
        content: currentMemory.content ?? "",

        favorite: currentMemory.favorite ?? false,
        archived: currentMemory.archived ?? false,

        category: currentMemory.category ?? null,
        tags: currentMemory.tags ?? [],

        created_at:
          currentMemory.created_at ?? new Date().toISOString(),

        updated_at:
          currentMemory.updated_at ??
          currentMemory.created_at ??
          new Date().toISOString(),

        last_opened: currentMemory.last_opened ?? null,
      };
    });
  }, [memories, user?.id]);

  async function handleCreateMemory(data: NewMemoryData) {
    if (!user) {
      setErrorMessage(
        "Sua sessão não foi encontrada. Entre novamente no Memora."
      );
      return;
    }

    setErrorMessage("");

    const { error } = await createMemory({
      user_id: user.id,

      title: data.title,
      summary: data.summary,
      content: data.content,

      favorite: false,
      archived: false,

      category: null,
      tags: [],

      last_opened: null,
    });

    if (error) {
      console.error("Erro ao criar memória:", error);
      setErrorMessage(error.message);
      throw error;
    }

    await reload();
    setOpenModal(false);
  }

  return (
    <AppLayout title="Memórias">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-zinc-400">
            {normalizedMemories.length}{" "}
            {normalizedMemories.length === 1
              ? "memória encontrada"
              : "memórias encontradas"}
          </p>
        </div>

        <Button
          type="button"
          onClick={() => {
            setErrorMessage("");
            setOpenModal(true);
          }}
        >
          + Nova memória
        </Button>
      </div>

      {errorMessage && (
        <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {errorMessage}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center">
          <p className="text-zinc-400">
            Carregando memórias...
          </p>
        </div>
      ) : normalizedMemories.length === 0 ? (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center">
          <h2 className="text-xl font-semibold text-white">
            Nenhuma memória encontrada
          </h2>

          <p className="mt-2 text-zinc-400">
            Crie sua primeira memória para começar.
          </p>

          <Button
            type="button"
            onClick={() => setOpenModal(true)}
            className="mt-6"
          >
            Criar primeira memória
          </Button>
        </div>
      ) : (
        <div className="grid gap-4">
          {normalizedMemories.map((memory) => (
            <MemoryCard
              key={memory.id}
              memory={memory}
            />
          ))}
        </div>
      )}

      <NewMemoryModal
        open={openModal}
        onClose={() => {
          setOpenModal(false);
          setErrorMessage("");
        }}
        onSave={handleCreateMemory}
      />
    </AppLayout>
  );
}