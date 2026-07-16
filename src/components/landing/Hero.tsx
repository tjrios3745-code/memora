"use client";

import {
  Brain,
  CalendarDays,
  FileText,
  ImageIcon,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

import type { AuthMode } from "@/components/landing/AuthPanel";

type HeroProps = {
  onOpenAuth: (mode: AuthMode) => void;
};

export default function Hero({
  onOpenAuth,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden">

      <div className="absolute left-1/2 top-24 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-20 px-6 py-24 lg:grid-cols-2 lg:px-8">

        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            <Sparkles size={16} />
            Memora AI Beta
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight text-white lg:text-7xl">
            Nunca mais esqueça
            <br />

            <span className="text-blue-500">
              uma ideia importante.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">
            O Memora é sua segunda memória. Guarde documentos,
            tarefas, imagens, links e converse com uma Inteligência
            Artificial que conhece suas informações.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => onOpenAuth("register")}
              className="rounded-xl bg-blue-600 px-7 py-4 text-lg font-semibold text-white transition hover:bg-blue-500"
            >
              Começar gratuitamente
            </button>

            <button
              type="button"
              onClick={() => onOpenAuth("login")}
              className="rounded-xl border border-zinc-700 px-7 py-4 text-lg font-semibold text-zinc-300 transition hover:border-zinc-600 hover:bg-zinc-900 hover:text-white"
            >
              Entrar
            </button>
          </div>

          <div className="mt-10 flex flex-wrap gap-8 text-sm text-zinc-500">
            <div className="flex items-center gap-2">
              <ShieldCheck
                size={18}
                className="text-green-500"
              />

              Dados protegidos
            </div>

            <div className="flex items-center gap-2">
              <Brain
                size={18}
                className="text-blue-500"
              />

              Inteligência artificial integrada
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-10 rounded-full bg-blue-600/20 blur-[120px]" />

          <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 shadow-2xl shadow-blue-950/30">

            <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
              <div className="flex gap-2">
                <div className="h-3 w-3 rounded-full bg-red-500" />
                <div className="h-3 w-3 rounded-full bg-yellow-500" />
                <div className="h-3 w-3 rounded-full bg-green-500" />
              </div>

              <span className="text-xs text-zinc-500">
                app.memora.ai
              </span>
            </div>

            <div className="grid min-h-[470px] grid-cols-[150px_1fr] sm:grid-cols-[170px_1fr]">

              <aside className="border-r border-zinc-800 bg-zinc-950/40 p-4 sm:p-5">
                <div className="mb-8 flex items-center gap-2">
                  <Brain
                    size={20}
                    className="text-blue-500"
                  />

                  <span className="font-bold text-white">
                    Memora
                  </span>
                </div>

                <div className="space-y-2 text-xs text-zinc-500 sm:text-sm">
                  <div className="rounded-lg bg-blue-600 px-3 py-2 text-white">
                    Dashboard
                  </div>

                  <div className="px-3 py-2">
                    Memórias
                  </div>

                  <div className="px-3 py-2">
                    Favoritas
                  </div>

                  <div className="px-3 py-2">
                    Recentes
                  </div>

                  <div className="px-3 py-2">
                    Arquivadas
                  </div>
                </div>
              </aside>

              <div className="p-4 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      Minhas memórias
                    </h3>

                    <p className="mt-1 text-xs text-zinc-500 sm:text-sm">
                      Tudo o que importa, em um só lugar.
                    </p>
                  </div>

                  <div className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-medium text-white">
                    + Nova
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-500">
                  <Search size={18} />
                  Pesquisar memórias...
                </div>

                <div className="mt-6 space-y-3">
                  <PreviewCard
                    icon={<CalendarDays size={18} />}
                    title="Capacitação ENEM"
                    text="Dia 22 de agosto às 08:00"
                  />

                  <PreviewCard
                    icon={<FileText size={18} />}
                    title="Contrato Starlink"
                    text="Documento PDF"
                  />

                  <PreviewCard
                    icon={<ImageIcon size={18} />}
                    title="Banner UAB"
                    text="Imagem criada pela IA"
                  />

                  <PreviewCard
                    icon={<Star size={18} />}
                    title="Presente do Henry"
                    text="Memória favorita"
                  />
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

type PreviewCardProps = {
  icon: React.ReactNode;
  title: string;
  text: string;
};

function PreviewCard({
  icon,
  title,
  text,
}: PreviewCardProps) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 transition hover:border-blue-500/30">
      <div className="flex items-center gap-3">
        <div className="text-blue-500">
          {icon}
        </div>

        <div className="min-w-0">
          <p className="truncate font-semibold text-white">
            {title}
          </p>

          <p className="truncate text-sm text-zinc-500">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}