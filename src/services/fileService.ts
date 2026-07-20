import { supabase } from "@/lib/supabase";

import type { MemoryFile } from "@/types/memoryFile";

const STORAGE_BUCKETS = {
  documents: "documentos",
  images: "fotos",
  audio: "áudio",
  videos: "videos",
} as const;

export function getBucketForFile(
  file: File
): string {
  if (file.type.startsWith("image/")) {
    return STORAGE_BUCKETS.images;
  }

  if (file.type.startsWith("audio/")) {
    return STORAGE_BUCKETS.audio;
  }

  if (file.type.startsWith("video/")) {
    return STORAGE_BUCKETS.videos;
  }

  return STORAGE_BUCKETS.documents;
}

export async function uploadFile(
  file: File,
  bucket: string,
  userId: string,
  memoryId: string
): Promise<string> {
  const safeName = sanitizeFileName(file.name);

  const storagePath = [
    userId,
    memoryId,
    `${Date.now()}-${crypto.randomUUID()}-${safeName}`,
  ].join("/");

  const { error } = await supabase.storage
    .from(bucket)
    .upload(storagePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType:
        file.type || "application/octet-stream",
    });

  if (error) {
    throw error;
  }

  return storagePath;
}

export async function saveFileRecord(
  data: Omit<
    MemoryFile,
    "id" | "created_at"
  >
): Promise<MemoryFile> {
  const { data: createdFile, error } =
    await supabase
      .from("memory_files")
      .insert(data)
      .select("*")
      .single();

  if (error) {
    throw error;
  }

  return createdFile as MemoryFile;
}

export async function uploadAndRegisterMemoryFile({
  file,
  userId,
  memoryId,
}: {
  file: File;
  userId: string;
  memoryId: string;
}): Promise<MemoryFile> {
  const bucket = getBucketForFile(file);

  const storagePath = await uploadFile(
    file,
    bucket,
    userId,
    memoryId
  );

  try {
    return await saveFileRecord({
      user_id: userId,
      memory_id: memoryId,
      bucket,
      storage_path: storagePath,
      original_name: file.name,
      mime_type:
        file.type || "application/octet-stream",
      file_size: file.size,
      extracted_text: null,
    });
  } catch (error) {
    // Se o banco falhar, remove o arquivo enviado
    // para evitar arquivos órfãos no Storage.
    await supabase.storage
      .from(bucket)
      .remove([storagePath]);

    throw error;
  }
}

export async function getFiles(
  memoryId: string
): Promise<MemoryFile[]> {
  const { data, error } = await supabase
    .from("memory_files")
    .select("*")
    .eq("memory_id", memoryId)
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    throw error;
  }

  return (data ?? []) as MemoryFile[];
}

export async function deleteFile(
  bucket: string,
  storagePath: string,
  id: string
): Promise<void> {
  const { error: storageError } =
    await supabase.storage
      .from(bucket)
      .remove([storagePath]);

  if (storageError) {
    throw storageError;
  }

  const { error: databaseError } =
    await supabase
      .from("memory_files")
      .delete()
      .eq("id", id);

  if (databaseError) {
    throw databaseError;
  }
}

export async function getSignedUrl(
  bucket: string,
  storagePath: string
): Promise<string> {
  const { data, error } =
    await supabase.storage
      .from(bucket)
      .createSignedUrl(storagePath, 3600);

  if (error) {
    throw error;
  }

  return data.signedUrl;
}

function sanitizeFileName(
  fileName: string
): string {
  return fileName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .replace(/-+/g, "-")
    .toLowerCase();
}