"use client";

import {
  BellRing,
  Brain,
  FileText,
  ImageIcon,
  Link2,
  Mic,
  Search,
  ShieldCheck,
  Sparkles,
  Tags,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Documentos e PDFs",
    description:
      "Guarde contratos, comprovantes, anotações e arquivos importantes em um só lugar.",
    detail: "Arquivos organizados",
  },
  {
    icon: ImageIcon,
    title: "Imagens",
    description:
      "Salve fotos, capturas de tela, banners e referências visuais para encontrar depois.",
    detail: "Conteúdo visual",
  },
  {
    icon: Mic,
    title: "Áudios",
    description:
      "Armazene gravações, ideias faladas e registros de reuniões para consultar quando precisar.",
    detail: "Memórias por voz",
  },
  {
    icon: Link2,
    title: "Links e referências",
    description:
      "Organize páginas, vídeos, notícias e conteúdos da internet sem perder informações importantes.",
    detail: "Tudo conectado",
  },
  {
    icon: Tags,
    title: "Organização inteligente",
    description:
      "Use categorias, tags, favoritos e arquivos para manter suas informações sempre organizadas.",
    detail: "Encontre mais rápido",
  },
  {
    icon: Brain,
    title: "Memora AI",
    description:
      "Converse naturalmente com suas memórias e receba respostas usando o que você armazenou.",
    detail: "IA integrada",
  },
];

export default function Features() {
  return (
    <section
      id="recursos"
      className="relative scroll-mt-20 overflow-hidden border-t border-slate-800 bg-slate-950 px-6 py-24 text-white sm:py-28"
    >
      <div className="pointer-events-none absolute -left-48 top-20 h-[420px] w-[420px] rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="pointer-events-none absolute -right-48 bottom-0 h-[460px] w-[460px] rounded-full bg-indigo-500/10 blur-[150px]" />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(51,65,85,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(51,65,85,0.1)_1px,transparent_1px)] bg-[size:56px_56px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
            <Sparkles size={16} />
            Recursos
          </div>

          <h2 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Tudo o que importa,
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              em um só lugar.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            O Memora reúne suas informações e ajuda você a organizar, pesquisar
            e encontrar o que precisa sem depender apenas da memória.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 p-7 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-blue-500/35 hover:bg-slate-900 hover:shadow-[0_25px_70px_rgba(37,99,235,0.14)]"
              >
                <div className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-blue-500/0 blur-3xl transition duration-300 group-hover:bg-blue-500/15" />

                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition duration-300 group-hover:scale-105 group-hover:bg-blue-500/15">
                      <Icon size={25} />
                    </div>

                    <span className="rounded-full border border-slate-700 bg-slate-950/60 px-3 py-1.5 text-xs font-medium text-slate-500">
                      {feature.detail}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-white">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {feature.description}
                  </p>

                  <div className="mt-7 h-px bg-gradient-to-r from-blue-500/40 via-slate-700 to-transparent opacity-60" />
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 grid gap-4 rounded-3xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-xl sm:grid-cols-3 sm:p-8">
          <Highlight
            icon={<Search size={20} />}
            title="Busca rápida"
            description="Encontre informações por título, conteúdo, categoria ou palavras relacionadas."
          />

          <Highlight
            icon={<BellRing size={20} />}
            title="Lembretes"
            description="Mantenha compromissos e informações importantes sempre ao seu alcance."
          />

          <Highlight
            icon={<ShieldCheck size={20} />}
            title="Dados protegidos"
            description="Cada usuário acessa somente suas próprias memórias e informações."
          />
        </div>
      </div>
    </section>
  );
}

type HighlightProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

function Highlight({
  icon,
  title,
  description,
}: HighlightProps) {
  return (
    <div className="flex gap-4 rounded-2xl p-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
        {icon}
      </div>

      <div>
        <h3 className="font-semibold text-white">
          {title}
        </h3>

        <p className="mt-1 text-sm leading-6 text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );
}