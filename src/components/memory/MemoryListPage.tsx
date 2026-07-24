"use client";

import { useEffect, useMemo, useState } from "react";

import { useAuth } from "@/hooks/useAuth";
import { getMemories } from "@/services/memoryService";

import MemoryToolbar from "@/components/memory/list/MemoryToolbar";

type Memory = {
  id: string;
  title: string;
  content: string;
  category?: string | null;
  created_at: string;
};

export default function MemoryListPage() {
  const { user } = useAuth();

  const [memories, setMemories] = useState<Memory[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  // 🔄 carregar memórias
  useEffect(() => {
    async function load() {
      try {
        if (!user) return;

        const data = await getMemories(user.id);
        setMemories(data ?? []);
      } catch (error) {
        console.error("Erro ao carregar memórias:", error);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [user]);

  // 📂 categorias únicas
  const categories = useMemo(() => {
    return Array.from(
      new Set(
        (memories ?? [])
          .map((m) => m.category)
          .filter(Boolean)
      )
    ) as string[];
  }, [memories]);

  // 🔍 filtro
  const filteredMemories = useMemo(() => {
    return (memories ?? []).filter((memory) => {
      const matchesSearch =
        memory.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        memory.content
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        !category || memory.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [memories, search, category]);

  if (loading) {
    return (
      <div className="p-6 text-sm text-zinc-500">
        Carregando memórias...
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">

      {/* 🔥 HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">
          Suas memórias
        </h1>
        <p className="text-sm text-zinc-500">
          Gerencie e encontre tudo o que você salvou
        </p>
      </div>

      {/* 🔎 TOOLBAR */}
      <MemoryToolbar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        categories={categories ?? []}
      />

      {/* 📦 LISTA */}
      {filteredMemories.length === 0 ? (
        <div className="mt-20 flex flex-col items-center text-center">
          <div className="text-4xl mb-4">🧠</div>

          <h2 className="text-lg font-semibold text-zinc-700 dark:text-zinc-200">
            Nenhuma memória encontrada
          </h2>

          <p className="text-sm text-zinc-500 mt-2">
            Tente ajustar sua busca ou crie uma nova memória
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-6">
          {filteredMemories.map((memory) => (
            <div
              key={memory.id}
              className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
            >
              {/* glow */}
              <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100 bg-gradient-to-br from-blue-500/5 to-violet-500/5" />

              <div className="relative z-10">
                <h3 className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">
                  {memory.title}
                </h3>

                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 line-clamp-3">
                  {memory.content}
                </p>

                {memory.category && (
                  <span className="mt-3 inline-block rounded-full bg-gradient-to-r from-blue-500/10 to-violet-500/10 px-3 py-1 text-xs font-medium text-blue-600 dark:text-blue-400">
                    {memory.category}
                  </span>
                )}

                <div className="mt-4 text-xs text-zinc-400">
                  {new Date(memory.created_at).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}