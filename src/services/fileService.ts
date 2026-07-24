import { supabase } from "@/lib/supabase";

import type { MemoryFile } from "@/types/memoryFile";

const STORAGE_BUCKETS = {
  documents: "documentos",
  images: "fotos",
  audio: "audio",
  videos: "videos",
} as const;

export type UploadStatus =
  | "preparing"
  | "uploading"
  | "registering"
  | "completed"
  | "error";

export type UploadProgressEvent = {
  status: UploadStatus;
  fileName: string;
  message: string;
  progress: number;
};

type UploadProgressCallback = (
  event: UploadProgressEvent
) => void;

type UploadAndRegisterParams = {
  file: File;
  userId: string;
  memoryId: string;
  onProgress?: UploadProgressCallback;
};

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
  memoryId: string,
  onProgress?: UploadProgressCallback
): Promise<string> {
  onProgress?.({
    status: "preparing",
    fileName: file.name,
    message: "Preparando arquivo...",
    progress: 10,
  });

  const safeName =
    sanitizeFileName(file.name);

  const storagePath = [
    userId,
    memoryId,
    `${Date.now()}-${createUniqueId()}-${safeName}`,
  ].join("/");

  onProgress?.({
    status: "uploading",
    fileName: file.name,
    message: "Enviando arquivo...",
    progress: 40,
  });

  const { error } = await supabase.storage
    .from(bucket)
    .upload(storagePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType:
        file.type ||
        "application/octet-stream",
    });

  if (error) {
    onProgress?.({
      status: "error",
      fileName: file.name,
      message: error.message,
      progress: 0,
    });

    throw error;
  }

  onProgress?.({
    status: "uploading",
    fileName: file.name,
    message:
      "Arquivo enviado. Registrando informações...",
    progress: 75,
  });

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
  onProgress,
}: UploadAndRegisterParams): Promise<MemoryFile> {
  const bucket =
    getBucketForFile(file);

  const storagePath =
    await uploadFile(
      file,
      bucket,
      userId,
      memoryId,
      onProgress
    );

  try {
    onProgress?.({
      status: "registering",
      fileName: file.name,
      message:
        "Registrando arquivo na memória...",
      progress: 85,
    });

    const createdFile =
      await saveFileRecord({
        user_id: userId,
        memory_id: memoryId,
        bucket,
        storage_path: storagePath,
        original_name: file.name,
        mime_type:
          file.type ||
          "application/octet-stream",
        file_size: file.size,
        extracted_text: null,
      });

    onProgress?.({
      status: "completed",
      fileName: file.name,
      message: "Arquivo enviado.",
      progress: 100,
    });

    return createdFile;
  } catch (error) {
    await supabase.storage
      .from(bucket)
      .remove([storagePath]);

    onProgress?.({
      status: "error",
      fileName: file.name,
      message:
        error instanceof Error
          ? error.message
          : "Falha ao registrar o arquivo.",
      progress: 0,
    });

    throw error;
  }
}

export async function uploadMultipleMemoryFiles({
  files,
  userId,
  memoryId,
  onFileProgress,
}: {
  files: File[];
  userId: string;
  memoryId: string;
  onFileProgress?: (
    file: File,
    event: UploadProgressEvent
  ) => void;
}): Promise<{
  uploaded: MemoryFile[];
  failed: Array<{
    file: File;
    error: unknown;
  }>;
}> {
  const uploaded: MemoryFile[] = [];

  const failed: Array<{
    file: File;
    error: unknown;
  }> = [];

  for (const file of files) {
    try {
      const result =
        await uploadAndRegisterMemoryFile({
          file,
          userId,
          memoryId,
          onProgress: (event) => {
            onFileProgress?.(
              file,
              event
            );
          },
        });

      uploaded.push(result);
    } catch (error) {
      failed.push({
        file,
        error,
      });
    }
  }

  return {
    uploaded,
    failed,
  };
}

export async function getFiles(
  memoryId: string
): Promise<MemoryFile[]> {
  const { data, error } =
    await supabase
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
  const { error: databaseError } =
    await supabase
      .from("memory_files")
      .delete()
      .eq("id", id);

  if (databaseError) {
    throw databaseError;
  }

  const { error: storageError } =
    await supabase.storage
      .from(bucket)
      .remove([storagePath]);

  if (storageError) {
    console.error(
      "O registro foi excluído, mas o arquivo não pôde ser removido do Storage:",
      storageError
    );

    throw storageError;
  }
}

export async function getSignedUrl(
  bucket: string,
  storagePath: string
): Promise<string> {
  const { data, error } =
    await supabase.storage
      .from(bucket)
      .createSignedUrl(
        storagePath,
        3600
      );

  if (error) {
    throw error;
  }

  return data.signedUrl;
}

export async function downloadFile(
  bucket: string,
  storagePath: string
): Promise<Blob> {
  const { data, error } =
    await supabase.storage
      .from(bucket)
      .download(storagePath);

  if (error) {
    throw error;
  }

  return data;
}

function sanitizeFileName(
  fileName: string
): string {
  const sanitized = fileName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(
      /[^a-zA-Z0-9._-]/g,
      "-"
    )
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();

  return sanitized || "arquivo";
}

function createUniqueId(): string {
  if (
    typeof crypto !== "undefined" &&
    "randomUUID" in crypto
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}`;
}