"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import {
  ArrowRight,
  Brain,
  CalendarDays,
  FileText,
  ImageIcon,
  Mic,
  Play,
  Sparkles,
} from "lucide-react";

type Conversation = {
  question: string;
  answer: string;
  attachment: {
    name: string;
    description: string;
    type: "document" | "image" | "audio" | "calendar";
  };
};

type ChatPhase =
  | "typing-question"
  | "thinking"
  | "typing-answer"
  | "complete";

const conversations: Conversation[] = [
  {
    question: "Onde salvei o contrato do projeto?",
    answer:
      "Encontrei o arquivo na categoria Documentos. Ele foi atualizado há dois dias e está disponível para consulta.",
    attachment: {
      name: "Contrato do Projeto.pdf",
      description: "Documento • Atualizado há 2 dias",
      type: "document",
    },
  },
  {
    question: "Qual é minha próxima reunião?",
    answer:
      "Sua próxima reunião está marcada para amanhã, às 14h, com a equipe do projeto.",
    attachment: {
      name: "Reunião da equipe",
      description: "Agenda • Amanhã às 14h",
      type: "calendar",
    },
  },
  {
    question: "Onde está a imagem da apresentação?",
    answer:
      "Encontrei a imagem usada como capa da apresentação na categoria Imagens.",
    attachment: {
      name: "Capa da Apresentação.png",
      description: "Imagem PNG • 1920 × 1080",
      type: "image",
    },
  },
  {
    question: "Tenho alguma gravação recente?",
    answer:
      "Sim. Encontrei uma gravação da reunião de planejamento realizada há dois dias.",
    attachment: {
      name: "Reunião de Planejamento.mp3",
      description: "Áudio • 42 minutos",
      type: "audio",
    },
  },
];

const thinkingMessages = [
  "Pesquisando suas memórias...",
  "Analisando informações...",
  "Montando a resposta...",
];

export default function IASection() {
  const [conversationIndex, setConversationIndex] = useState(0);
  const [phase, setPhase] = useState<ChatPhase>("typing-question");
  const [typedQuestion, setTypedQuestion] = useState("");
  const [typedAnswer, setTypedAnswer] = useState("");
  const [thinkingIndex, setThinkingIndex] = useState(0);

  const conversation = useMemo(
    () => conversations[conversationIndex],
    [conversationIndex]
  );

  useEffect(() => {
    setTypedQuestion("");
    setTypedAnswer("");
    setThinkingIndex(0);
    setPhase("typing-question");

    let position = 0;
    let nextPhaseTimer: number | undefined;

    const typingTimer = window.setInterval(() => {
      position += 1;

      setTypedQuestion(
        conversation.question.slice(0, position)
      );

      if (position >= conversation.question.length) {
        window.clearInterval(typingTimer);

        nextPhaseTimer = window.setTimeout(() => {
          setPhase("thinking");
        }, 500);
      }
    }, 38);

    return () => {
      window.clearInterval(typingTimer);

      if (nextPhaseTimer) {
        window.clearTimeout(nextPhaseTimer);
      }
    };
  }, [conversation.question]);

  useEffect(() => {
    if (phase !== "thinking") {
      return;
    }

    setThinkingIndex(0);

    const messageTimer = window.setInterval(() => {
      setThinkingIndex((current) =>
        Math.min(
          current + 1,
          thinkingMessages.length - 1
        )
      );
    }, 700);

    const answerTimer = window.setTimeout(() => {
      window.clearInterval(messageTimer);
      setPhase("typing-answer");
    }, 2300);

    return () => {
      window.clearInterval(messageTimer);
      window.clearTimeout(answerTimer);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "typing-answer") {
      return;
    }

    setTypedAnswer("");

    let position = 0;

    const typingTimer = window.setInterval(() => {
      position += 1;

      setTypedAnswer(
        conversation.answer.slice(0, position)
      );

      if (position >= conversation.answer.length) {
        window.clearInterval(typingTimer);
        setPhase("complete");
      }
    }, 24);

    return () => {
      window.clearInterval(typingTimer);
    };
  }, [conversation.answer, phase]);

  useEffect(() => {
    if (phase !== "complete") {
      return;
    }

    const nextConversationTimer = window.setTimeout(() => {
      setConversationIndex((current) =>
        current === conversations.length - 1
          ? 0
          : current + 1
      );
    }, 4000);

    return () => {
      window.clearTimeout(nextConversationTimer);
    };
  }, [phase]);

  function selectConversation(index: number) {
    if (index === conversationIndex) {
      setConversationIndex((current) => current);
      return;
    }

    setConversationIndex(index);
  }

  return (
    <section
      id="memora-ai"
      className="relative scroll-mt-20 overflow-hidden border-t border-slate-800 bg-slate-950 px-6 py-24 text-white sm:py-28"
    >
      <div className="pointer-events-none absolute -left-52 top-16 h-[480px] w-[480px] rounded-full bg-blue-600/10 blur-[160px]" />

      <div className="pointer-events-none absolute -right-48 bottom-0 h-[460px] w-[460px] rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(51,65,85,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(51,65,85,0.08)_1px,transparent_1px)] bg-[size:58px_58px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.88fr_1.12fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
            <Sparkles size={16} />
            Memora AI
          </div>

          <h2 className="mt-7 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Converse com
            <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              sua própria memória.
            </span>
          </h2>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
            Pergunte naturalmente. O Memora pesquisa documentos,
            imagens, áudios, compromissos e anotações para encontrar
            a resposta certa em poucos segundos.
          </p>

          <div className="mt-9 space-y-4">
            <Feature text="Entende perguntas em linguagem natural" />
            <Feature text="Pesquisa todas as informações armazenadas" />
            <Feature text="Mostra a origem de cada resposta" />
            <Feature text="Encontra arquivos e compromissos rapidamente" />
          </div>

          <Link
            href="/register"
            className="group mt-10 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-0.5 hover:bg-blue-500"
          >
            Criar meu Memora

            <ArrowRight
              size={18}
              className="transition group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute -inset-10 rounded-[44px] bg-gradient-to-br from-blue-600/25 via-cyan-500/10 to-indigo-500/20 blur-3xl" />

          <div className="relative overflow-hidden rounded-[30px] border border-slate-700/80 bg-slate-900/95 shadow-[0_40px_110px_rgba(2,6,23,0.75)] backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-950/40">
                  <Brain size={21} />
                </div>

                <div>
                  <p className="font-semibold text-white">
                    Memora AI
                  </p>

                  <p className="flex items-center gap-2 text-xs text-emerald-400">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    Online
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-300">
                Demonstração ao vivo
              </span>
            </div>

            <div className="min-h-[480px] p-5 sm:p-6">
              <div className="flex justify-end">
                <div className="max-w-[86%] rounded-2xl rounded-br-md bg-blue-600 px-5 py-4 text-sm leading-6 text-white shadow-lg shadow-blue-950/20">
                  {typedQuestion}

                  {phase === "typing-question" && (
                    <TypingCursor />
                  )}
                </div>
              </div>

              {(phase === "thinking" ||
                phase === "typing-answer" ||
                phase === "complete") && (
                <div className="mt-5 flex justify-start">
                  <div
                    className={`max-w-[92%] rounded-2xl rounded-bl-md border px-5 py-4 text-sm leading-7 transition duration-500 ${
                      phase === "complete"
                        ? "border-blue-500/30 bg-blue-500/10 shadow-[0_0_35px_rgba(59,130,246,0.12)]"
                        : "border-slate-700 bg-slate-950/80"
                    }`}
                  >
                    <div className="mb-3 flex items-center gap-2 font-semibold text-blue-300">
                      <Sparkles size={15} />
                      Memora AI
                    </div>

                    {phase === "thinking" ? (
                      <ThinkingIndicator
                        message={
                          thinkingMessages[thinkingIndex]
                        }
                      />
                    ) : (
                      <>
                        <p className="text-slate-300">
                          {typedAnswer}

                          {phase === "typing-answer" && (
                            <TypingCursor />
                          )}
                        </p>

                        {phase === "complete" && (
                          <AttachmentCard
                            attachment={
                              conversation.attachment
                            }
                          />
                        )}
                      </>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-8 border-t border-slate-800 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Outras perguntas
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {conversations.map((item, index) => (
                    <button
                      key={item.question}
                      type="button"
                      onClick={() =>
                        selectConversation(index)
                      }
                      className={`rounded-full border px-3 py-2 text-xs transition ${
                        index === conversationIndex
                          ? "border-blue-500/40 bg-blue-500/15 text-blue-300"
                          : "border-slate-700 bg-slate-950/60 text-slate-400 hover:border-blue-500/30 hover:text-white"
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-800 bg-slate-950/40 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3">
                <span className="flex-1 text-sm text-slate-500">
                  Pergunte qualquer coisa sobre suas memórias...
                </span>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <ArrowRight size={18} />
                </div>
              </div>
            </div>
          </div>

          <FloatingItem
            className="-left-7 top-24 hidden -rotate-6 lg:flex"
            icon={<FileText size={16} />}
            label="Documento encontrado"
          />

          <FloatingItem
            className="-right-7 top-48 hidden rotate-6 lg:flex"
            icon={<ImageIcon size={16} />}
            label="Imagem analisada"
          />

          <FloatingItem
            className="-bottom-5 left-16 hidden rotate-3 lg:flex"
            icon={<Mic size={16} />}
            label="Áudio localizado"
          />
        </div>
      </div>
    </section>
  );
}

function ThinkingIndicator({
  message,
}: {
  message: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-slate-400">
      <div className="flex gap-1.5">
        <span className="h-2 w-2 animate-bounce rounded-full bg-blue-400 [animation-delay:-0.3s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-blue-400 [animation-delay:-0.15s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-blue-400" />
      </div>

      <span className="ml-1">
        {message}
      </span>
    </div>
  );
}

function TypingCursor() {
  return (
    <span className="ml-1 inline-block h-4 w-0.5 animate-pulse bg-current align-middle" />
  );
}

function AttachmentCard({
  attachment,
}: {
  attachment: Conversation["attachment"];
}) {
  return (
    <div className="mt-4 flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-950/70 p-3 transition hover:border-blue-500/30">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
        <AttachmentIcon type={attachment.type} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-white">
          {attachment.name}
        </p>

        <p className="mt-0.5 truncate text-xs text-slate-500">
          {attachment.description}
        </p>
      </div>

      {attachment.type === "audio" && (
        <button
          type="button"
          aria-label="Reproduzir áudio"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-500"
        >
          <Play size={15} />
        </button>
      )}
    </div>
  );
}

function AttachmentIcon({
  type,
}: {
  type: Conversation["attachment"]["type"];
}) {
  if (type === "image") {
    return <ImageIcon size={19} />;
  }

  if (type === "audio") {
    return <Mic size={19} />;
  }

  if (type === "calendar") {
    return <CalendarDays size={19} />;
  }

  return <FileText size={19} />;
}

function FloatingItem({
  className,
  icon,
  label,
}: {
  className: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div
      className={`absolute items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2.5 text-xs font-medium text-slate-300 shadow-xl backdrop-blur-xl ${className}`}
    >
      <span className="text-blue-400">
        {icon}
      </span>

      {label}
    </div>
  );
}

function Feature({
  text,
}: {
  text: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.9)]" />

      <span className="text-slate-300">
        {text}
      </span>
    </div>
  );
}