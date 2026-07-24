import { supabase } from "@/lib/supabase";

export async function getMemories(userId?: string) {
  let query = supabase.from("memories").select("*");

  // 🔥 se tiver user, filtra
  if (userId) {
    query = query.eq("user_id", userId);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Erro ao buscar memórias:", error);
    throw error;
  }

  return data || [];
}