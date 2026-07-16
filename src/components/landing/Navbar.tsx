"use client";

import Link from "next/link";
import { Brain } from "lucide-react";

import type { AuthMode } from "@/components/landing/AuthPanel";

type NavbarProps = {
  onOpenAuth: (mode: AuthMode) => void;
};

export default function Navbar({
  onOpenAuth,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-zinc-950/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 shadow-lg shadow-blue-950/30">
            <Brain
              size={24}
              className="text-white"
            />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-white">
              Memora
            </h1>

            <p className="text-xs text-zinc-500">
              Sua segunda memória
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
          <a
            href="#recursos"
            className="transition hover:text-white"
          >
            Recursos
          </a>

          <a
            href="#memora-ai"
            className="transition hover:text-white"
          >
            Memora AI
          </a>

          <a
            href="#como-funciona"
            className="transition hover:text-white"
          >
            Como funciona
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenAuth("login")}
            className="rounded-xl border border-zinc-800 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-900 hover:text-white"
          >
            Entrar
          </button>

          <button
            type="button"
            onClick={() => onOpenAuth("register")}
            className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:from-blue-500 hover:to-purple-500"
          >
            Criar conta
          </button>
        </div>
      </div>
    </header>
  );
}