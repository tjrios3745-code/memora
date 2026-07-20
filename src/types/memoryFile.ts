export type MemoryFileType =
  | "document"
  | "image"
  | "audio"
  | "video";

export interface MemoryFile {
  id: string;

  user_id: string;

  memory_id: string | null;

  bucket: string;

  storage_path: string;

  original_name: string;

  mime_type: string | null;

  file_size: number | null;

  extracted_text: string | null;

  created_at: string;
}