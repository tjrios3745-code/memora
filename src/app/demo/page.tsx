"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import {
  ArrowLeft,
  Brain,
  FileText,
  Search,
  Sparkles,
  Star,
} from "lucide-react";

type DemoMemory = {
  id: number;
  title: string;
  summary: string;
  category: string;
  favorite: boolean;
};

const demoMemories: DemoMemory[] = [
  {
    id: 1,
    title: "Reunião da equipe",
    summary: "Marcada para amanhã, às 14h.",
    category: "Agenda",
    favorite: true,
  },
  {
    id: 2,
    title: "Contrato do projeto",
    summary: "Documento PDF com informações, prazos e responsabilidades.",
    category: "Documento",
    favorite: false,
  },
  {
    id: 3,
    title: "Planejamento semanal",
    summary: "Lista de tarefas, prioridades e compromissos da semana.",
    category: "Organização",
    favorite: true,
  },
  {
    id: 4,
    title: "Comprovante de pagamento",
    summary: "Arquivo salvo na categoria Finanças.",
    category: "Finanças",
    favorite: false,
  },
];

const demoQuestions = [
  "Quando é minha próxima reunião?",
  "Onde salvei o contrato do projeto?",
  "Quais são minhas prioridades da semana?",
];

export default function DemoPage() {
  const [search, setSearch] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(
    "Faça uma pergunta sobre as memórias de demonstração."
  );

  const filteredMemories = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) {
      return demoMemories;
    }

    return demoMemories.filter((memory) => {
      return (
        memory.title.toLowerCase().includes(term) ||
        memory.summary.toLowerCase().includes(term) ||
        memory.category.toLowerCase().includes(term)
      );
    });
  }, [search]);

  function askMemora(selectedQuestion?: string) {
    const currentQuestion = (selectedQuestion ?? question)
      .trim()
      .toLowerCase();

    if (!currentQuestion) {
      setAnswer("Digite uma pergunta para o Memora AI.");
      return;
    }

    if (
      currentQuestion.includes("reunião") ||
      currentQuestion.includes("próxima")
    ) {
      setAnswer(
        "Sua próxima reunião está registrada para amanhã, às 14h."
      );
      return;
    }

    if (
      currentQuestion.includes("contrato") ||
      currentQuestion.includes("projeto")
    ) {
      setAnswer(
        "Encontrei o arquivo “Contrato do Projeto.pdf” na categoria Documento."
      );
      return;
    }

    if (
      currentQuestion.includes("prioridades") ||
      currentQuestion.includes("semana") ||
      currentQuestion.includes("planejamento")
    ) {
      setAnswer(
        "Suas principais prioridades são concluir a apresentação, revisar o orçamento e confirmar a reunião da equipe."
      );
      return;
    }

    setAnswer(
      "Encontrei informações relacionadas, mas esta demonstração responde apenas às perguntas sugeridas."
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-950/90 px-6 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5">
          <Link
            href="/"
            className="flex items-center gap-2 text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={19} />
            Voltar
          </Link>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
              <Brain size={21} />
            </div>

            <div>
              <p className="font-bold">
                Memora Demo
              </p>

              <p className="text-xs text-slate-500">
                Explore sem criar conta
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
          >
            Criar conta
          </Link>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[1fr_420px]">
        <section>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl">
            <div>
              <p className="text-sm font-semibold text-blue-400">
                Demonstração interativa
              </p>

              <h1 className="mt-2 text-3xl font-bold">
                Experimente sua segunda memória
              </h1>

              <p className="mt-3 text-slate-400">
                Pesquise, abra memórias fictícias e converse com o Memora AI.
              </p>
            </div>

            <div className="relative mt-7">
              <Search
                size={19}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                type="search"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Pesquisar memórias..."
                className="w-full rounded-2xl border border-slate-700 bg-slate-950 py-4 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
              />
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {filteredMemories.map((memory) => (
                <article
                  key={memory.id}
                  className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5 transition hover:border-blue-500/40"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                      <FileText size={20} />
                    </div>

                    {memory.favorite && (
                      <Star
                        size={18}
                        className="fill-yellow-400 text-yellow-400"
                      />
                    )}
                  </div>

                  <h2 className="mt-5 text-lg font-semibold">
                    {memory.title}
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {memory.summary}
                  </p>

                  <span className="mt-4 inline-flex rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-400">
                    {memory.category}
                  </span>
                </article>
              ))}
            </div>

            {filteredMemories.length === 0 && (
              <div className="mt-6 rounded-2xl border border-dashed border-slate-700 px-6 py-12 text-center text-slate-500">
                Nenhuma memória encontrada.
              </div>
            )}
          </div>
        </section>

        <aside className="h-fit rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-slate-900 p-6 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600">
              <Sparkles size={20} />
            </div>

            <div>
              <h2 className="font-bold">
                Memora AI
              </h2>

              <p className="text-sm text-slate-500">
                Pergunte sobre as memórias
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            {demoQuestions.map((demoQuestion) => (
              <button
                key={demoQuestion}
                type="button"
                onClick={() => {
                  setQuestion(demoQuestion);
                  askMemora(demoQuestion);
                }}
                className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-left text-sm text-slate-300 transition hover:border-blue-500/40 hover:text-white"
              >
                {demoQuestion}
              </button>
            ))}
          </div>

          <textarea
            value={question}
            onChange={(event) =>
              setQuestion(event.target.value)
            }
            rows={4}
            placeholder="Digite sua pergunta..."
            className="mt-5 w-full resize-none rounded-2xl border border-slate-700 bg-slate-950 p-4 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
          />

          <button
            type="button"
            onClick={() => askMemora()}
            className="mt-3 w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-500"
          >
            Perguntar ao Memora
          </button>

          <div className="mt-5 rounded-2xl border border-blue-500/20 bg-blue-500/10 p-5">
            <p className="text-sm font-semibold text-blue-300">
              Resposta
            </p>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              {answer}
            </p>
          </div>

          <p className="mt-5 text-center text-xs text-slate-500">
            Esta página usa dados fictícios e não altera sua conta.
          </p>
        </aside>
      </div>
    </main>
  );
}