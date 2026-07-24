export type ChatRole =
  | "user"
  | "assistant";

export type ChatMessageStatus =
  | "sending"
  | "completed"
  | "error";

export type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string;
  status?: ChatMessageStatus;
};

export type SuggestedQuestion = {
  id: string;
  label: string;
  question: string;
};