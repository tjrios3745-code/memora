"use client";

import {
  Brain,
  FileText,
  Search,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: FileText,
    title: "Guarde",
    description:
      "Salve documentos, imagens, links, áudios, anotações e informações importantes.",
  },
  {
    number: "02",
    icon: Brain,
    title: "Organize",
    description:
      "O Memora ajuda você a manter tudo separado por categorias, tags e contexto.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Pergunte",
    description:
      "Converse naturalmente com o Memora AI sobre tudo o que você armazenou.",
  },
  {
    number: "04",
    icon: Search,
    title: "Encontre",
    description:
      "Receba respostas rápidas e localize a informação certa em poucos segundos.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="relative scroll-mt-20 overflow-hidden border-t border-slate-800 bg-slate-950 px-6 py-24 text-white sm:py-28"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-indigo-500/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
            <Sparkles size={16} />
            Como funciona
          </div>

          <h2 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Simples desde
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              o primeiro uso.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Você salva uma informação, o Memora organiza e depois ajuda você a
            encontrar exatamente o que precisa.
          </p>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent lg:block" />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="group relative rounded-3xl border border-slate-800 bg-slate-900/60 p-7 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-blue-500/35 hover:shadow-[0_25px_70px_rgba(37,99,235,0.14)]"
                >
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-blue-500/20 bg-slate-950 text-blue-400 shadow-xl shadow-slate-950/30 transition duration-300 group-hover:scale-105 group-hover:bg-blue-500/10">
                    <Icon size={30} />
                  </div>

                  <span className="mt-6 inline-flex rounded-full border border-slate-700 bg-slate-950/60 px-3 py-1 text-xs font-bold tracking-[0.18em] text-slate-500">
                    {step.number}
                  </span>

                  <h3 className="mt-5 text-xl font-bold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}