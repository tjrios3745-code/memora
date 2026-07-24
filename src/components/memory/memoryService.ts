import { supabase } from "@/lib/supabase";

export async function updateMemory(
  id: string,
  data: {
    title: string;
    content: string;
    category?: string;
  }
) {
  const { error } = await supabase
    .from("memories")
    .update(data)
    .eq("id", id);

  if (error) throw error;
}

export async function deleteMemory(id: string) {
  const { error } = await supabase
    .from("memories")
    .delete()
    .eq("id", id);

  if (error) throw error;
}