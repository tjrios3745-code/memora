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

}