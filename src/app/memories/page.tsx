"use client";

import { useState } from "react";

import AppLayout from "@/components/layout/AppLayout";

import MemoryCard from "@/components/memory/card/MemoryCard";
import NewMemoryModal from "@/components/memory/editor/NewMemoryModal";

import { useAuth } from "@/hooks/useAuth";
import { useMemories } from "@/hooks/useMemories";

import { createMemory } from "@/services/memoryService";

export default function MemoriesPage() {

  const { user } = useAuth();

  const {
    memories,
    loading,
    reload,
  } = useMemories();

  const [openModal, setOpenModal] = useState(false);

  async function handleCreateMemory(data: {
    title: string;
    summary: string;
    content: string;
  }) {

    if (!user) return;

    const { error } = await createMemory({
      user_id: user.id,
      title: data.title,
      summary: data.summary,
      content: data.content,
    });

    if (error) {
      alert(error.message);
      return;
    }

    await reload();

    setOpenModal(false);

  }

  return (

    <AppLayout title="Memórias">

      <div className="mb-6 flex items-center justify-between">

        <p className="text-zinc-400">

          {memories.length} memórias

        </p>

        <button
          onClick={() => setOpenModal(true)}
          className="rounded-xl bg-blue-600 px-6 py-3 hover:bg-blue-700"
        >
          + Nova memória
        </button>

      </div>

      {loading && (

        <p>Carregando...</p>

      )}

      <div className="grid gap-4">

        {memories.map((memory) => (

          <MemoryCard
            key={memory.id}
            memory={memory}
          />

        ))}

      </div>

      <NewMemoryModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSave={handleCreateMemory}
      />

    </AppLayout>

  );

}