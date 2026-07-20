import { supabase } from "@/lib/supabase";
import { Memory } from "@/types/memory";

/*
|--------------------------------------------------------------------------
| LISTAR TODAS
|--------------------------------------------------------------------------
*/

export async function getMemories(
  userId: string
): Promise<Memory[]> {

  const { data, error } = await supabase
    .from("memories")
    .select("*")
    .eq("user_id", userId)
    .eq("archived", false)
    .order("updated_at", {
      ascending: false,
    });

  if (error) throw error;

  return (data ?? []) as Memory[];
}

/*
|--------------------------------------------------------------------------
| FAVORITAS
|--------------------------------------------------------------------------
*/

export async function getFavoriteMemories(
  userId: string
): Promise<Memory[]> {

  const { data, error } = await supabase
    .from("memories")
    .select("*")
    .eq("user_id", userId)
    .eq("favorite", true)
    .eq("archived", false)
    .order("updated_at", {
      ascending: false,
    });

  if (error) throw error;

  return (data ?? []) as Memory[];
}

/*
|--------------------------------------------------------------------------
| ARQUIVADAS
|--------------------------------------------------------------------------
*/

export async function getArchivedMemories(
  userId: string
): Promise<Memory[]> {

  const { data, error } = await supabase
    .from("memories")
    .select("*")
    .eq("user_id", userId)
    .eq("archived", true)
    .order("updated_at", {
      ascending: false,
    });

  if (error) throw error;

  return (data ?? []) as Memory[];
}

/*
|--------------------------------------------------------------------------
| RECENTES
|--------------------------------------------------------------------------
*/

export async function getRecentMemories(
  userId: string
): Promise<Memory[]> {

  const { data, error } = await supabase
    .from("memories")
    .select("*")
    .eq("user_id", userId)
    .order("last_opened", {
      ascending: false,
    });

  if (error) throw error;

  return (data ?? []) as Memory[];
}

/*
|--------------------------------------------------------------------------
| UMA MEMÓRIA
|--------------------------------------------------------------------------
*/

export async function getMemory(
  id: string
): Promise<Memory | null> {

  const { data, error } = await supabase
    .from("memories")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data as Memory;
}

/*
|--------------------------------------------------------------------------
| CRIAR
|--------------------------------------------------------------------------
*/

export async function createMemory(
  memory: Partial<Memory>
): Promise<Memory> {
  const { data, error } = await supabase
    .from("memories")
    .insert(memory)
    .select("*")
    .single();

  if (error) {
    throw error;
  }

  return data as Memory;
}

/*
|--------------------------------------------------------------------------
| EDITAR
|--------------------------------------------------------------------------
*/

export async function updateMemory(
  id: string,
  values: Partial<Memory>
) {

  return await supabase
    .from("memories")
    .update(values)
    .eq("id", id);
}

/*
|--------------------------------------------------------------------------
| EXCLUIR
|--------------------------------------------------------------------------
*/

export async function deleteMemory(
  id: string
) {

  return await supabase
    .from("memories")
    .delete()
    .eq("id", id);
}

/*
|--------------------------------------------------------------------------
| FAVORITAR
|--------------------------------------------------------------------------
*/

export async function favoriteMemory(
  id: string,
  favorite: boolean
) {

  return await supabase
    .from("memories")
    .update({
      favorite,
    })
    .eq("id", id);
}

/*
|--------------------------------------------------------------------------
| ARQUIVAR
|--------------------------------------------------------------------------
*/

export async function archiveMemory(
  id: string
) {

  return await supabase
    .from("memories")
    .update({
      archived: true,
    })
    .eq("id", id);
}

/*
|--------------------------------------------------------------------------
| RESTAURAR
|--------------------------------------------------------------------------
*/

export async function restoreMemory(
  id: string
) {

  return await supabase
    .from("memories")
    .update({
      archived: false,
    })
    .eq("id", id);
}

/*
|--------------------------------------------------------------------------
| ÚLTIMA ABERTURA
|--------------------------------------------------------------------------
*/

export async function updateLastOpened(
  id: string
) {

  return await supabase
    .from("memories")
    .update({
      last_opened: new Date().toISOString(),
    })
    .eq("id", id);
}

/*
|--------------------------------------------------------------------------
| PESQUISA
|--------------------------------------------------------------------------
*/

export async function searchMemories(
  userId: string,
  query: string
): Promise<Memory[]> {

  const { data, error } = await supabase
    .from("memories")
    .select("*")
    .eq("user_id", userId)
    .or(
      `title.ilike.%${query}%,summary.ilike.%${query}%,content.ilike.%${query}%`
    );

  if (error) throw error;

  return (data ?? []) as Memory[];
}