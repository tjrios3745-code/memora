"use client";

import {
  Archive,
  Brain,
  FileText,
  ImageIcon,
  Search,
  ShieldCheck,
  Star,
  WandSparkles,
} from "lucide-react";

const features = [
  {
    title: "Busca inteligente",
    description:
      "Encontre informações pelo título, resumo ou conteúdo em poucos segundos.",
    icon: Search,
  },
  {
    title: "Memora AI",
    description:
      "Converse com suas memórias e receba respostas usando o seu próprio contexto.",
    icon: Brain,
  },
  {
    title: "Organização simples",
    description:
      "Mantenha suas informações organizadas sem complicação.",
    icon: FileText,
  },
  {
    title: "Favoritas",
    description:
      "Marque o que é importante para encontrar rapidamente depois.",
    icon: Star,
  },
  {
    title: "Imagens com IA",
    description:
      "Crie imagens, banners e materiais visuais diretamente no Memora.",
    icon: ImageIcon,
  },
  {
    title: "Arquivamento",
    description:
      "Guarde informações antigas sem precisar excluir definitivamente.",
    icon: Archive,
  },
  {
    title: "Automação inteligente",
    description:
      "Deixe a IA ajudar a resumir, categorizar e melhorar suas informações.",
    icon: WandSparkles,
  },
  {
    title: "Dados protegidos",
    description:
      "Cada usuário acessa apenas as próprias memórias e informações.",
    icon: ShieldCheck,
  },
];

export default function Features() {
  return (
    <section
      id="recursos"
      className="border-t border-zinc-900 bg-zinc-950 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Recursos
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Tudo o que importa, em um só lugar
          </h2>

          <p className="mt-5 text-base leading-7 text-zinc-400 sm:text-lg">
            Guarde informações, organize sua rotina e use Inteligência
            Artificial para encontrar ou criar o que precisar.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="group rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-zinc-900"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition group-hover:border-blue-400/40 group-hover:bg-blue-500/15">
                  <Icon size={22} />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-white">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-500">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}