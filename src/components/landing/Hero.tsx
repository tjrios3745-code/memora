"use client";

import Link from "next/link";

import {
  ArrowRight,
  Brain,
  CheckCircle2,
  FileText,
  ImageIcon,
  Link2,
  Mic,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import DashboardPreview from "@/components/landing/DashboardPreview";
import type { AuthMode } from "@/components/landing/AuthPanel";

type HeroProps = {
  onOpenAuth: (mode: AuthMode) => void;
};

export default function Hero({
  onOpenAuth,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute -left-44 top-10 h-[520px] w-[520px] rounded-full bg-blue-600/20 blur-[150px]" />

      <div className="pointer-events-none absolute -right-52 top-0 h-[650px] w-[650px] rounded-full bg-indigo-500/15 blur-[170px]" />

      <div className="pointer-events-none absolute bottom-[-200px] left-1/3 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(51,65,85,0.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(51,65,85,0.18)_1px,transparent_1px)] bg-[size:52px_52px]" />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-slate-900/80 to-transparent" />

      <div className="relative mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <div className="inline-flex flex-col items-start rounded-2xl border border-blue-500/20 bg-blue-500/10 px-4 py-3 text-blue-300 backdrop-blur-xl">
  
  <div className="flex items-center gap-2 text-sm font-semibold">
    <Sparkles size={16} />
    MEMORA
  </div>

  <span className="text-[11px] font-medium bg-gradient-to-r from-blue-300 to-indigo-300 bg-clip-text text-transparent">
    2026 Edition
  </span>

</div>
          
          <h1 className="mt-8 max-w-2xl text-5xl font-bold leading-[1.05] tracking-tight text-white lg:text-7xl">
            Nunca mais esqueça
            <span className="mt-3 block bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              uma informação importante.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400">
            Guarde documentos, imagens, áudios, links e anotações. Depois,
            pergunte naturalmente. O Memora encontra tudo em segundos usando
            Inteligência Artificial.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => onOpenAuth("register")}
              className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 text-base font-semibold transition hover:-translate-y-0.5 hover:bg-blue-500"
            >
              Criar meu Memora

              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </button>

            <Link
              href="/demo"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-7 py-4 text-base font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-blue-400/40 hover:bg-slate-800 hover:text-white"
            >
              <Play size={18} />
              Ver demonstração
            </Link>
          </div>

          <button
            type="button"
            onClick={() => onOpenAuth("login")}
            className="mt-5 cursor-pointer text-left text-sm font-medium text-slate-400 transition hover:text-blue-300"
          >
            Já possui uma conta?
            <span className="ml-1 font-semibold text-blue-400">
              Entrar
            </span>
          </button>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-slate-400">
            <span className="flex items-center gap-2">
              <ShieldCheck
                size={17}
                className="text-emerald-400"
              />
              Dados protegidos
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle2
                size={17}
                className="text-blue-400"
              />
              Cadastro gratuito
            </span>

            <span className="flex items-center gap-2">
              <Brain
                size={17}
                className="text-indigo-400"
              />
              IA integrada
            </span>
          </div>

          <div className="mt-10 grid max-w-xl gap-3 sm:grid-cols-2">
            <FeatureItem
              icon={<FileText size={17} />}
              label="Documentos e PDFs"
            />

            <FeatureItem
              icon={<ImageIcon size={17} />}
              label="Imagens"
            />

            <FeatureItem
              icon={<Mic size={17} />}
              label="Áudios"
            />

            <FeatureItem
              icon={<Link2 size={17} />}
              label="Links e anotações"
            />
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-10 rounded-[40px] bg-gradient-to-r from-blue-600/20 via-cyan-500/10 to-indigo-500/20 blur-3xl" />

          <div className="relative lg:scale-95 xl:scale-100">
            <DashboardPreview />
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 bg-slate-900/40 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-10 px-6 py-5 text-sm text-slate-500">
          <span>Guarde</span>
          <span>Organize</span>
          <span>Pesquise</span>
          <span>Pergunte</span>
          <span>Encontre</span>
        </div>
      </div>
    </section>
  );
}

type FeatureItemProps = {
  icon: React.ReactNode;
  label: string;
};

function FeatureItem({
  icon,
  label,
}: FeatureItemProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3 text-sm text-slate-300 backdrop-blur-xl">
      <span className="text-blue-400">
        {icon}
      </span>

      {label}
    </div>
  );
}