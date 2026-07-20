"use client";

import {
  ArrowRight,
  Clock3,
  Folder,
} from "lucide-react";

import Link from "next/link";

import MemoryCard from "@/components/memory/card/MemoryCard";

type Props = {
  memories: any[];
};

export default function RecentMemories({
  memories,
}: Props) {
  return (
    <section className="mt-12">

      <div className="mb-6 flex items-center justify-between">

        <div>

          <p className="text-sm font-semibold text-violet-300">
            Memórias recentes
          </p>

          <h2 className="mt-1 text-3xl font-bold text-white">
            Continue de onde parou
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            Suas últimas memórias adicionadas ou atualizadas.
          </p>

        </div>

        <Link
          href="/memories"
          className="group hidden items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-900 px-5 py-3 text-sm font-medium text-zinc-300 transition hover:border-violet-500/30 hover:bg-zinc-800 md:flex"
        >
          Ver todas

          <ArrowRight
            size={16}
            className="transition group-hover:translate-x-1"
          />

        </Link>

      </div>

      {memories.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-5">
          {memories.map((memory) => (
            <MemoryCard
              key={memory.id}
              memory={memory}
            />
          ))}
        </div>
      )}

    </section>
  );
}

function EmptyState() {
  return (
    <div className="rounded-3xl border border-dashed border-zinc-800 bg-zinc-900/50 p-12 text-center">

      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-300">
        <Folder size={30} />
      </div>

      <h3 className="mt-6 text-2xl font-semibold text-white">
        Nenhuma memória encontrada
      </h3>

      <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-zinc-500">
        Comece registrando documentos,
        ideias, fotos, vídeos ou qualquer
        informação importante.
      </p>

      <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-4 py-2 text-sm text-zinc-400">

        <Clock3 size={16} />

        Suas próximas memórias aparecerão aqui.

      </div>

    </div>
  );
}