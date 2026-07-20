"use client";

import Link from "next/link";
import {
  usePathname,
  useRouter,
} from "next/navigation";

import {
  Archive,
  Brain,
  Clock3,
  Home,
  LogOut,
  Settings,
  Sparkles,
  Star,
  X,
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { signOut } from "@/services/authService";

type SidebarProps = {
  open?: boolean;
  onClose?: () => void;
};

const menuItems = [
  {
    title: "Início",
    href: "/dashboard",
    icon: Home,
  },
  {
    title: "Biblioteca",
    href: "/memories",
    icon: Brain,
  },
  {
    title: "Favoritas",
    href: "/favorites",
    icon: Star,
  },
  {
    title: "Recentes",
    href: "/recent",
    icon: Clock3,
  },
  {
    title: "Arquivadas",
    href: "/archived",
    icon: Archive,
  },
];

export default function Sidebar({
  open = false,
  onClose,
}: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const { user } = useAuth();

  const userName =
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "Usuário";

  const userEmail = user?.email || "";

  const userInitial =
    userName.trim().charAt(0).toUpperCase() ||
    "U";

  function isActive(href: string): boolean {
    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  }

  function handleNavigation(): void {
    onClose?.();
  }

  async function handleLogout(): Promise<void> {
    const confirmed = window.confirm(
      "Deseja realmente sair do Memora?"
    );

    if (!confirmed) {
      return;
    }

    const { error } = await signOut();

    if (error) {
      window.alert(
        `Não foi possível sair: ${error.message}`
      );

      return;
    }

    onClose?.();

    router.replace("/");
    router.refresh();
  }

  return (
    <>
      {/* Fundo escurecido no celular */}
      <button
        type="button"
        aria-label="Fechar menu"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        aria-label="Menu principal"
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-[min(18rem,88vw)] shrink-0 flex-col border-r shadow-2xl transition-transform duration-300 ease-out lg:sticky lg:top-0 lg:z-30 lg:h-screen lg:w-72 lg:translate-x-0 lg:shadow-none ${
          open
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
        style={{
          backgroundColor:
            "var(--background-card)",
          borderColor: "var(--border)",
          color: "var(--foreground)",
        }}
      >
        {/* Logo */}
        <div
          className="flex items-center justify-between border-b px-5 py-5 sm:px-6"
          style={{
            borderColor: "var(--border)",
          }}
        >
          <Link
            href="/dashboard"
            onClick={handleNavigation}
            className="flex min-w-0 items-center gap-3"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-lg">
              <Brain size={23} />
            </div>

            <div className="min-w-0">
              <h1
                className="truncate text-xl font-bold"
                style={{
                  color: "var(--foreground)",
                }}
              >
                Memora
              </h1>

              <p
                className="mt-0.5 truncate text-xs"
                style={{
                  color:
                    "var(--foreground-muted)",
                }}
              >
                Converse com a sua vida.
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar menu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition hover:bg-black/5 lg:hidden dark:hover:bg-white/5"
            style={{
              color: "var(--foreground-muted)",
            }}
          >
            <X size={21} />
          </button>
        </div>

        {/* Navegação */}
        <nav className="flex-1 overflow-y-auto px-4 py-5">
          <p
            className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider"
            style={{
              color: "var(--foreground-muted)",
            }}
          >
            Navegação
          </p>

          <div className="space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleNavigation}
                  aria-current={
                    active ? "page" : undefined
                  }
                  className="flex min-h-12 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition duration-200 hover:translate-x-0.5"
                  style={{
                    background: active
                      ? "linear-gradient(135deg, #2563eb, #7c3aed)"
                      : "transparent",
                    color: active
                      ? "#ffffff"
                      : "var(--foreground-muted)",
                  }}
                >
                  <Icon
                    size={20}
                    className="shrink-0"
                  />

                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>

          {/* IA */}
          <div
            className="mt-8 rounded-3xl border p-5"
            style={{
              borderColor: "var(--border)",
              backgroundColor:
                "var(--background-secondary)",
            }}
          >
            <div className="flex items-center gap-2">
              <Sparkles
                size={18}
                className="text-violet-500"
              />

              <span
                className="font-semibold"
                style={{
                  color: "var(--foreground)",
                }}
              >
                Memora AI
              </span>
            </div>

            <p
              className="mt-3 text-sm leading-6"
              style={{
                color:
                  "var(--foreground-muted)",
              }}
            >
              Em breve você poderá conversar
              com todas as suas memórias.
            </p>

            <div className="mt-4 inline-flex rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-500">
              Em desenvolvimento
            </div>
          </div>
        </nav>

        {/* Usuário */}
        <div
          className="border-t p-4"
          style={{
            borderColor: "var(--border)",
          }}
        >
          <div
            className="mb-3 rounded-2xl border p-3.5"
            style={{
              borderColor: "var(--border)",
              backgroundColor:
                "var(--background-secondary)",
            }}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-sm font-bold text-white">
                {userInitial}
              </div>

              <div className="min-w-0">
                <p
                  className="truncate text-sm font-semibold"
                  style={{
                    color: "var(--foreground)",
                  }}
                >
                  {userName}
                </p>

                {userEmail && (
                  <p
                    className="mt-0.5 truncate text-xs"
                    style={{
                      color:
                        "var(--foreground-muted)",
                    }}
                  >
                    {userEmail}
                  </p>
                )}
              </div>
            </div>
          </div>

          <Link
            href="/settings"
            onClick={handleNavigation}
            className="flex min-h-12 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition"
            style={{
              color: isActive("/settings")
                ? "#ffffff"
                : "var(--foreground-muted)",
              background: isActive("/settings")
                ? "linear-gradient(135deg, #2563eb, #7c3aed)"
                : "transparent",
            }}
          >
            <Settings size={20} />
            Configurações
          </Link>

          <button
            type="button"
            onClick={() =>
              void handleLogout()
            }
            className="mt-1 flex min-h-12 w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition hover:bg-red-500/10 hover:text-red-500"
            style={{
              color: "var(--foreground-muted)",
            }}
          >
            <LogOut size={20} />
            Sair
          </button>
        </div>
      </aside>
    </>
  );
}