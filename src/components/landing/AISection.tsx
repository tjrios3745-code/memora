"use client";

import { Brain, Sparkles } from "lucide-react";

export default function AISection() {
  return (
    <section
      id="memora-ai"
      className="border-t border-zinc-900 bg-zinc-950 px-6 py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Texto */}

        <div>

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">

            <Sparkles size={16} />

            Memora AI

          </div>

          <h2 className="mt-6 text-4xl font-bold leading-tight">

            Converse com
            <br />

            suas memórias.

          </h2>

          <p className="mt-6 text-lg leading-8 text-zinc-400">

            O Memora AI entende suas memórias,
            documentos, tarefas e informações.

            Basta fazer uma pergunta.

          </p>

          <div className="mt-10 space-y-4">

            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">

              ✅ Encontra documentos

            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">

              ✅ Resume informações

            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">

              ✅ Cria textos

            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">

              ✅ Organiza automaticamente

            </div>

          </div>

        </div>

        {/* Chat */}

        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl">

          <div className="mb-8 flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600">

              <Brain />

            </div>

            <div>

              <h3 className="font-bold">

                Memora AI

              </h3>

              <p className="text-sm text-zinc-500">

                Online

              </p>

            </div>

          </div>

          {/* Usuário */}

          <div className="mb-6 flex justify-end">

            <div className="max-w-sm rounded-2xl bg-blue-600 px-5 py-4">

              Onde está o contrato da Starlink?

            </div>

          </div>

          {/* IA */}

          <div className="mb-6 flex">

            <div className="max-w-md rounded-2xl bg-zinc-800 px-5 py-4">

              Encontrei 3 documentos relacionados.

              <br /><br />

              📄 Contrato Principal.pdf

              <br />

              📄 Instalação Starlink

              <br />

              📄 Pagamentos 2026

            </div>

          </div>

          {/* Usuário */}

          <div className="mb-6 flex justify-end">

            <div className="max-w-sm rounded-2xl bg-blue-600 px-5 py-4">

              Faça um resumo.

            </div>

          </div>

          {/* IA */}

          <div className="flex">

            <div className="max-w-md rounded-2xl bg-zinc-800 px-5 py-4">

              O contrato possui duração de 24 meses,
              prevê suporte técnico integral e mensalidade
              fixa.

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}