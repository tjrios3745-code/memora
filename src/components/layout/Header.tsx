"use client";

import {
  Bell,
  Menu,
  Moon,
  Plus,
  Search,
  Sun,
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/contexts/ThemeContext";
import { useNewMemory } from "@/contexts/NewMemoryContext";

type HeaderProps = {
  onOpenMenu: () => void;
};

export default function Header({
  onOpenMenu,
}: HeaderProps) {
  const { user } = useAuth();

  const {
    theme,
    resolvedTheme,
    setTheme,
  } = useTheme();

  const { openNewMemory } =
    useNewMemory();

  const userName =
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "Usuário";

  const userInitial =
    userName.trim().charAt(0).toUpperCase() ||
    "U";

  function toggleTheme(): void {
    setTheme(
      resolvedTheme === "dark"
        ? "light"
        : "dark"
    );
  }

  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur-xl transition-colors duration-300"
      style={{
        backgroundColor:
          "color-mix(in srgb, var(--background-card) 88%, transparent)",
        borderColor: "var(--border)",
        color: "var(--foreground)",
      }}
    >
      <div className="flex min-h-20 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Abrir menu"
          title="Abrir menu"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition hover:bg-black/5 lg:hidden dark:hover:bg-white/5"
          style={{
            borderColor: "var(--border)",
            color: "var(--foreground-muted)",
          }}
        >
          <Menu size={21} />
        </button>

        <div className="min-w-0 flex-1">
          <div
            className="relative mx-auto w-full max-w-3xl rounded-2xl border transition duration-200 focus-within:border-violet-500 focus-within:shadow-[0_0_0_3px_rgba(139,92,246,0.10)]"
            style={{
              backgroundColor:
                "var(--background-secondary)",
              borderColor: "var(--border)",
            }}
          >
            <Search
              size={19}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-violet-500"
            />

            <input
              type="search"
              placeholder="Pesquisar memórias..."
              aria-label="Pesquisar memórias"
              className="h-12 w-full bg-transparent pl-12 pr-4 text-sm outline-none placeholder:opacity-70 sm:h-14 sm:text-base"
              style={{
                color: "var(--foreground)",
              }}
            />
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              resolvedTheme === "dark"
                ? "Ativar tema claro"
                : "Ativar tema escuro"
            }
            title={
              theme === "system"
                ? "Tema automático"
                : resolvedTheme === "dark"
                  ? "Ativar tema claro"
                  : "Ativar tema escuro"
            }
            className="flex h-11 w-11 items-center justify-center rounded-xl border transition hover:bg-black/5 dark:hover:bg-white/5"
            style={{
              borderColor: "var(--border)",
              color: "var(--foreground-muted)",
            }}
          >
            {resolvedTheme === "dark" ? (
              <Moon size={20} />
            ) : (
              <Sun size={20} />
            )}
          </button>

          <button
            type="button"
            aria-label="Notificações"
            title="Notificações"
            className="hidden h-11 w-11 items-center justify-center rounded-xl border transition hover:bg-black/5 sm:flex dark:hover:bg-white/5"
            style={{
              borderColor: "var(--border)",
              color: "var(--foreground-muted)",
            }}
          >
            <Bell size={20} />
          </button>

          <button
            type="button"
            onClick={openNewMemory}
            aria-label="Nova memória"
            title="Nova memória"
            className="hidden h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 sm:flex"
          >
            <Plus size={19} />

            <span className="hidden xl:inline">
              Nova memória
            </span>
          </button>

          <div
            className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-sm font-bold text-white"
            title={userName}
          >
            {userInitial}
          </div>
        </div>
      </div>
    </header>
  );
}