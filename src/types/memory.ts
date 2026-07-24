export interface MemoryFile {
  id: string;
  file_name: string;
  file_type: string;
  file_size: number;
  storage_path: string;
  extracted_text: string | null;
  created_at: string;
}

export interface Memory {
  id: string;
  user_id: string;

  title: string;
  summary: string;
  content: string;

  favorite: boolean;
  archived: boolean;

  category: string | null;
  tags: string[];

  created_at: string;
  updated_at: string;
  last_opened: string | null;

  // 🔥 ESSENCIAL PRA IA
  files?: MemoryFile[];
}