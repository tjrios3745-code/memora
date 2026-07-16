"use client";

import { useCallback, useEffect, useState } from "react";

import { getMemories } from "@/services/memoryService";
import { useAuth } from "@/hooks/useAuth";

export type Memory = {
  id: string;
  user_id: string;
  entity_id: string;
  title: string;
  summary: string;
  content: string;
  created_at: string;
  updated_at: string;
};

export function useMemories() {
  const { user } = useAuth();

  const [memories, setMemories] = useState<Memory[]>([]);
  const [loading, setLoading] = useState(true);

  const loadMemories = useCallback(async () => {
    if (!user) {
      setMemories([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await getMemories(user.id);

      if (error) {
        console.error("Erro ao carregar memórias:", error);
        setMemories([]);
        return;
      }

      setMemories(data ?? []);
    } catch (error) {
      console.error("Erro inesperado:", error);
      setMemories([]);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadMemories();
  }, [loadMemories]);

  return {
    memories,
    loading,
    reload: loadMemories,
  };
}