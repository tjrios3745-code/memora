"use client";

import { useState } from "react";

import MemoryToolbar from "@/components/memory/list/MemoryToolbar";
import MemoryList from "@/components/memory/list/MemoryList";
import { useSearch } from "@/hooks/useSearch";

import AppLayout from "@/components/layout/AppLayout";

import StatsGrid from "@/components/dashboard/sections/StatsGrid";
import RecentMemories from "@/components/dashboard/sections/RecentMemories";
import QuickActions from "@/components/dashboard/sections/QuickActions";

import NewMemoryModal from "@/components/memory/editor/NewMemoryModal";

import { useAuth } from "@/hooks/useAuth";
import { useMemories } from "@/hooks/useMemories";

import { createMemory } from "@/services/memoryService";

export default function Dashboard() {
  const { user } = useAuth();

  const {
    memories,
    loading,
    reload,
  } = useMemories();

  const {
    search,
    setSearch,
    filteredMemories,
} = useSearch(memories);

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

  // futuramente estes valores virão do banco
  const total = memories.length;
  const favorites = memories.filter((m: any) => m.favorite).length;
  const archived = memories.filter((m: any) => m.archived).length;

  const recent = memories.length > 10
    ? 10
    : memories.length;

  return (
    <AppLayout title="Dashboard">

      <StatsGrid
        total={total}
        favorites={favorites}
        recent={recent}
        archived={archived}
      />

      <QuickActions
        onNewMemory={() => setOpenModal(true)}
      />

      {!loading && (
        <RecentMemories
          memories={memories.slice(0,3)}
        />
      )}

      <NewMemoryModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSave={handleCreateMemory}
      />

    </AppLayout>
  );
}