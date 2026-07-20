"use client";

import {
  Brain,
  FilePlus2,
  FolderOpen,
  Search,
} from "lucide-react";

type Props = {
  onNewMemory: () => void;
};

export default function QuickActions({
  onNewMemory,
}: Props) {
  return (
    <section className="mb-10">

      <div className="mb-5">
        <h2 className="text-xl font-bold text-white">
          Ações rápidas
        </h2>

        <p className="mt-1 text-sm text-zinc-500">
          Comece rapidamente uma nova atividade.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

        {/* NOVA MEMÓRIA */}

        <button
          onClick={onNewMemory}
          className="group rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-600/20 via-violet-600/10 to-zinc-900 p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-violet-500 hover:shadow-[0_20px_60px_rgba(139,92,246,.18)]"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-300">
            <FilePlus2 size={26} />
          </div>

          <h3 className="mt-6 text-lg font-semibold text-white">
            Nova memória
          </h3>

          <p className="mt-2 text-sm leading-6 text-zinc-400">
            Salve rapidamente uma informação,
            documento, foto ou ideia.
          </p>
        </button>

        {/* IA */}

        <button
          disabled
          className="group rounded-3xl border border-zinc-800 bg-zinc-900 p-6 text-left opacity-80 transition hover:border-violet-500/20"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300">
            <Brain size={26} />
          </div>

          <h3 className="mt-6 text-lg font-semibold text-white">
            Conversar com IA
          </h3>

          <p className="mt-2 text-sm leading-6 text-zinc-500">
            Em breve você poderá conversar com
            todas as suas memórias.
          </p>

          <span className="mt-4 inline-flex rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-400">
            Em desenvolvimento
          </span>
        </button>

        {/* BUSCA */}

        <button
          disabled
          className="group rounded-3xl border border-zinc-800 bg-zinc-900 p-6 text-left opacity-80 transition hover:border-violet-500/20"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-500/10 text-green-300">
            <Search size={26} />
          </div>

          <h3 className="mt-6 text-lg font-semibold text-white">
            Busca Universal
          </h3>

          <p className="mt-2 text-sm leading-6 text-zinc-500">
            Pesquise documentos, fotos,
            pessoas, objetos e muito mais.
          </p>

          <span className="mt-4 inline-flex rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-400">
            Em breve
          </span>
        </button>

        {/* ESPAÇOS */}

        <button
          disabled
          className="group rounded-3xl border border-zinc-800 bg-zinc-900 p-6 text-left opacity-80 transition hover:border-violet-500/20"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-300">
            <FolderOpen size={26} />
          </div>

          <h3 className="mt-6 text-lg font-semibold text-white">
            Spaces
          </h3>

          <p className="mt-2 text-sm leading-6 text-zinc-500">
            Organize sua vida por áreas como
            Família, Trabalho, Saúde e Projetos.
          </p>

          <span className="mt-4 inline-flex rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-400">
            Em breve
          </span>
        </button>

      </div>

    </section>
  );
}