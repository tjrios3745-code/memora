import { supabaseAdmin as supabase } from "@/lib/supabaseAdmin";
import { generateEmbedding } from "./embeddingService";

export async function searchMemories(
  query: string,
  userId: string
) {
  const embedding = await generateEmbedding(query);

  const { data, error } = await supabase.rpc(
    "match_memories",
    {
      query_embedding: embedding,
      match_threshold: 0.7,
      match_count: 5,
    }
  );

  if (error) {
    console.error(error);
    throw error;
  }

  return data;
}