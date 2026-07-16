"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
  Brain,
  CheckCircle2,
  FileText,
  Search,
  Sparkles,
} from "lucide-react";

import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import AISection from "@/components/landing/AISection";

import AuthPanel, {
  type AuthMode,
} from "@/components/landing/AuthPanel";

export default function Home() {
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);

  const authSectionRef = useRef<HTMLDivElement | null>(null);

  function scrollToAuthPanel() {
    window.setTimeout(() => {
      authSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 100);
  }

  function handleOpenAuth(mode: AuthMode) {
    setAuthMode(mode);

    /*
     * Mesmo quando o painel já está aberto no mesmo modo,
     * este comando faz a página voltar até ele.
     */
    scrollToAuthPanel();
  }

  function handleCloseAuth() {
    setAuthMode(null);
  }

  function handleChangeAuthMode(mode: AuthMode) {
    setAuthMode(mode);
    scrollToAuthPanel();
  }

  useEffect(() => {
    if (!authMode) {
      return;
    }

    scrollToAuthPanel();
  }, [authMode]);

  return (
    <main className="min-h-screen overflow-x-hidden bg-zinc-950 text-white">
      <Navbar onOpenAuth={handleOpenAuth} />

      <Hero onOpenAuth={handleOpenAuth} />

      {authMode && (
        <div
          ref={authSectionRef}
          id="auth-section"
          className="scroll-mt-24 border-y border-zinc-900 bg-zinc-950 px-6 py-10"
        >
          <AuthPanel
            mode={authMode}
            onClose={handleCloseAuth}
            onChangeMode={handleChangeAuthMode}
          />
        </div>
      )}

      <Features />

      <AISection />

      <section
        id="como-funciona"
        className="border-t border-zinc-900 bg-zinc-950 px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
              Como funciona
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Simples desde o primeiro uso
            </h2>

            <p className="mt-5 text-zinc-400">
              Guarde uma informação e encontre novamente quando precisar.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <StepCard
              number="1"
              icon={<FileText size={24} />}
              title="Guarde"
              description="Registre ideias, tarefas, documentos e informações importantes."
            />

            <StepCard
              number="2"
              icon={<Brain size={24} />}
              title="Organize"
              description="Favorite, arquive e mantenha tudo organizado em um só lugar."
            />

            <StepCard
              number="3"
              icon={<Search size={24} />}
              title="Encontre"
              description="Pesquise ou pergunte diretamente para o Memora AI."
            />
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-900 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/15 via-zinc-900 to-purple-600/10 px-8 py-12 md:grid-cols-[1fr_auto] md:items-center md:px-12">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
                <Sparkles size={16} />
                Memora Beta
              </div>

              <h2 className="mt-6 text-3xl font-bold sm:text-4xl">
                Comece a construir sua segunda memória
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
                Crie sua conta gratuitamente e guarde o que você não quer
                esquecer.
              </p>

              <div className="mt-6 flex flex-wrap gap-4 text-sm text-zinc-400">
                <span className="flex items-center gap-2">
                  <CheckCircle2
                    size={17}
                    className="text-green-500"
                  />
                  Cadastro gratuito
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2
                    size={17}
                    className="text-green-500"
                  />
                  Dados protegidos
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2
                    size={17}
                    className="text-green-500"
                  />
                  IA integrada
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleOpenAuth("register")}
              className="cursor-pointer rounded-xl bg-blue-600 px-7 py-4 text-center font-semibold text-white transition hover:bg-blue-500 active:scale-95"
            >
              Criar minha conta
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-900 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-sm text-zinc-600 sm:flex-row">
          <Link
            href="/"
            className="flex items-center gap-2 text-zinc-400 transition hover:text-white"
          >
            <Brain
              size={19}
              className="text-blue-500"
            />

            <span className="font-semibold">
              Memora
            </span>
          </Link>

          <p>
            © 2026 Memora Labs. Todos os direitos reservados.
          </p>

          <span>
            Beta 0.1
          </span>
        </div>
      </footer>
    </main>
  );
}

type StepCardProps = {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
};

function StepCard({
  number,
  icon,
  title,
  description,
}: StepCardProps) {
  return (
    <article className="relative rounded-2xl border border-zinc-800 bg-zinc-900/50 p-7">
      <span className="absolute right-5 top-4 text-5xl font-bold text-zinc-800">
        {number}
      </span>

      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
        {icon}
      </div>

      <h3 className="mt-6 text-xl font-semibold">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-zinc-500">
        {description}
      </p>
    </article>
  );
}