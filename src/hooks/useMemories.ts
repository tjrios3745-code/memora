"use client";

import { useCallback, useEffect, useState } from "react";

import { useAuth } from "@/hooks/useAuth";
import { getMemories } from "@/services/memoryService";

import type { Memory } from "@/types/memory";

export function useMemories() {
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

      const data = await getMemories(user.id);

      setMemories(data);
    } catch (error) {
      console.error("Erro ao carregar memórias:", error);

      setMemories([]);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Não foi possível carregar as memórias."
      );
    } finally {
      setLoading(false);
    }
  }, [user]);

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