"use client";

import { useCallback, useEffect, useState } from "react";

import { useAuth } from "@/hooks/useAuth";

import {
  getArchivedMemories,
  getFavoriteMemories,
  getMemories,
  getRecentMemories,
} from "@/services/memoryService";

import type { Memory } from "@/types/memory";

export type MemoryCollectionType =
  | "all"
  | "favorites"
  | "recent"
  | "archived";

export function useMemoryCollection(
  type: MemoryCollectionType
) {
  const { user, loading: authLoading } = useAuth();

  const [memories, setMemories] = useState<Memory[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const reload = useCallback(async (): Promise<void> => {
    if (!user) {
      setMemories([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setErrorMessage("");

      let data: Memory[] = [];

      if (type === "favorites") {
        data = await getFavoriteMemories(user.id);
      } else if (type === "recent") {
        data = await getRecentMemories(user.id);
      } else if (type === "archived") {
        data = await getArchivedMemories(user.id);
      } else {
        data = await getMemories(user.id);
      }

      setMemories(data);
    } catch (error) {
      console.error(
        `Erro ao carregar coleção de memórias (${type}):`,
        error
      );

      setMemories([]);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Não foi possível carregar as memórias."
      );
    } finally {
      setLoading(false);
    }
  }, [type, user]);

  useEffect(() => {
    if (authLoading) {
      return;
    }

    void reload();
  }, [authLoading, reload]);

  return {
    memories,
    loading: authLoading || loading,
    errorMessage,
    reload,
  };
}