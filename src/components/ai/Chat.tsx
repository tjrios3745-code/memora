"use client";

import { useState } from "react";

import ChatWindow from "@/components/ai/ChatWindow";

import { searchMemories } from "@/services/searchService";
import { buildContextFromMemories } from "@/services/contextBuilder";
import { askMemoraAI } from "@/services/aiService";

import { useAuth } from "@/hooks/useAuth";

import type { ChatMessage } from "@/types/chat";

export default function Chat() {
  const { user } = useAuth();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(customQuestion?: string) {
    const question = customQuestion?.trim() || input.trim();

    if (!question || loading) return;

    const userMessage: ChatMessage = {
      id: createMessageId(),
      role: "user",
      content: question,
      createdAt: new Date().toISOString(),
      status: "completed",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      if (!user) throw new Error("Usuário não autenticado");

      // 🔍 Buscar memórias
      const memories = await searchMemories(question, user.id);

      // 🧠 Contexto das memórias + arquivos
      const memoryContext = buildContextFromMemories(memories);

      // 💬 Histórico (últimas 6 mensagens)
      const historyContext = messages
        .slice(-6)
        .map((m) => `${m.role}: ${m.content}`)
        .join("\n");

      const fullContext = `
HISTÓRICO:
${historyContext}

--------------------------------

${memoryContext}
`;

      // 🤖 IA
      const answer = await askMemoraAI(question, fullContext);

      const assistantMessage: ChatMessage = {
        id: createMessageId(),
        role: "assistant",
        content: answer,
        createdAt: new Date().toISOString(),
        status: "completed",
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error: any) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          id: createMessageId(),
          role: "assistant",
          content: error.message || "Erro na IA",
          createdAt: new Date().toISOString(),
          status: "error",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ChatWindow
      messages={messages}
      input={input}
      loading={loading}
      onInputChange={setInput}
      onSend={() => void sendMessage()}
      onSuggestionClick={(q) => void sendMessage(q)}
    />
  );
}

function createMessageId() {
  return crypto.randomUUID();
}