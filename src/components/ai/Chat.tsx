"use client";

import { useState } from "react";

import ChatHeader from "@/components/ai/ChatHeader";
import ChatInput from "@/components/ai/ChatInput";
import MessageList from "@/components/ai/MessageList";
import SuggestionCard from "@/components/ai/SuggestionCard";

import { useAuth } from "@/hooks/useAuth";
import { askMemora } from "@/services/aiService";

import type { ChatMessage } from "@/types/chat";

const suggestions = [
  {
    title: "O que você sabe sobre mim?",
    description:
      "Veja um resumo baseado nas suas memórias.",
  },
  {
    title: "Quais são meus projetos?",
    description:
      "Consulte projetos armazenados no Memora.",
  },
  {
    title: "Quais compromissos estão registrados?",
    description:
      "Procure reuniões, tarefas e datas importantes.",
  },
  {
    title: "Resuma minhas memórias mais recentes.",
    description:
      "Receba um resumo dos registros atuais.",
  },
];

const AI_DEVELOPMENT_MODE = true;

const DEVELOPMENT_MESSAGE =
  "A IA está temporariamente em modo de desenvolvimento. Em breve você poderá conversar com todas as suas memórias usando inteligência artificial.";

export default function Chat() {
  const { user } = useAuth();

  const [messages, setMessages] = useState<
    ChatMessage[]
  >([]);

  const [loading, setLoading] =
    useState(false);

  const userName =
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "Usuário";

  async function sendMessage(
    content: string
  ): Promise<void> {
    const normalizedContent = content.trim();

    if (!normalizedContent || loading) {
      return;
    }

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: normalizedContent,
      createdAt: new Date().toISOString(),
    };

    setMessages((current) => [
      ...current,
      userMessage,
    ]);

    setLoading(true);

    try {
      const answer = AI_DEVELOPMENT_MODE
        ? DEVELOPMENT_MESSAGE
        : await askMemora(normalizedContent);

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: answer,
        createdAt: new Date().toISOString(),
      };

      setMessages((current) => [
        ...current,
        assistantMessage,
      ]);
    } catch (error) {
      console.error(
        "Erro ao consultar Memora AI:",
        error
      );

      const errorMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          error instanceof Error
            ? error.message
            : "Não foi possível consultar o Memora AI.",
        createdAt: new Date().toISOString(),
      };

      setMessages((current) => [
        ...current,
        errorMessage,
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-screen flex-col bg-slate-950">
      <ChatHeader userName={userName} />

      {messages.length === 0 ? (
        <div className="flex flex-1 items-center justify-center overflow-y-auto">
          <div className="w-full max-w-3xl px-6 py-10">
            <h2 className="text-center text-3xl font-bold text-white">
              O que você gostaria de lembrar hoje?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-6 text-slate-500">
              O Memora AI responderá com base nas
              informações armazenadas na sua conta.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {suggestions.map((item) => (
                <SuggestionCard
                  key={item.title}
                  title={item.title}
                  description={item.description}
                  onClick={() =>
                    void sendMessage(item.title)
                  }
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <MessageList
          messages={messages}
          loading={loading}
        />
      )}

      <ChatInput
        loading={loading}
        onSend={(message) =>
          void sendMessage(message)
        }
      />
    </div>
  );
}