"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  Brain,
  Menu,
  Sparkles,
  X,
} from "lucide-react";

import type { AuthMode } from "@/components/landing/AuthPanel";

type NavbarProps = {
  onOpenAuth: (mode: AuthMode) => void;
};

const navigationItems = [
  {
    label: "Recursos",
    href: "#recursos",
  },
  {
    label: "Memora AI",
    href: "#memora-ai",
  },
  {
    label: "Como funciona",
    href: "#como-funciona",
  },
];

export default function Navbar({
  onOpenAuth,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 12);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function handleNavigationClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    event.preventDefault();

    const section = document.querySelector(href);

    section?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setMobileMenuOpen(false);
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-800/90 bg-slate-950/90 shadow-xl shadow-slate-950/30 backdrop-blur-2xl"
          : "border-slate-800/60 bg-slate-950/75 backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Página inicial do Memora"
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-950/40 transition duration-300 group-hover:-translate-y-0.5 group-hover:shadow-xl">
            <Brain size={23} />

            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-slate-950 bg-cyan-400" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-white">
                Memora
              </span>

              <span className="rounded-full border border-blue-500/25 bg-blue-500/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.18em] text-blue-300">
                2026 Edition
              </span>
            </div>

            <p className="mt-0.5 text-[11px] text-slate-500">
              Sua segunda memória inteligente
            </p>
          </div>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-9 md:flex"
        >
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) =>
                handleNavigationClick(event, item.href)
              }
              className="group relative py-2 text-sm font-medium text-slate-400 transition hover:text-white"
            >
              {item.label}

              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}

          <Link
            href="/demo"
            className="group relative flex items-center gap-1.5 py-2 text-sm font-medium text-slate-400 transition hover:text-blue-300"
          >
            <Sparkles size={14} />

            Demo

            <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-transform duration-300 group-hover:scale-x-100" />
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => onOpenAuth("login")}
            className="cursor-pointer rounded-xl border border-slate-700 bg-slate-900/60 px-5 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-blue-500/40 hover:bg-slate-800 hover:text-white"
          >
            Entrar
          </button>

          <button
            type="button"
            onClick={() => onOpenAuth("register")}
            className="cursor-pointer rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition hover:-translate-y-0.5 hover:from-blue-500 hover:to-cyan-400 hover:shadow-xl"
          >
            Criar conta grátis
          </button>
        </div>

        <button
          type="button"
          onClick={() =>
            setMobileMenuOpen((current) => !current)
          }
          aria-expanded={mobileMenuOpen}
          aria-label={
            mobileMenuOpen
              ? "Fechar menu"
              : "Abrir menu"
          }
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/60 text-slate-300 transition hover:border-blue-500/40 hover:text-white md:hidden"
        >
          {mobileMenuOpen ? (
            <X size={21} />
          ) : (
            <Menu size={21} />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-800 bg-slate-950/95 px-6 py-5 backdrop-blur-2xl md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) =>
                  handleNavigationClick(event, item.href)
                }
                className="rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-slate-900 hover:text-white"
              >
                {item.label}
              </a>
            ))}

            <Link
              href="/demo"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-slate-900 hover:text-white"
            >
              <Sparkles size={15} />
              Ver demonstração
            </Link>

            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-slate-800 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth("login");
                }}
                className="rounded-xl border border-slate-700 px-4 py-3 text-sm font-semibold text-slate-300"
              >
                Entrar
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth("register");
                }}
                className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white"
              >
                Criar conta
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}