"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  Archive,
  Brain,
  Clock3,
  LayoutDashboard,
  LogOut,
  Settings,
  Star,
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { signOut } from "@/services/authService";

const menuItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Memórias",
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

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const { user } = useAuth();

  const userName =
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "Usuário";

  const userEmail = user?.email || "";

  const userInitial = userName
    .trim()
    .charAt(0)
    .toUpperCase();

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  async function handleLogout() {
    const confirmed = window.confirm(
      "Deseja realmente sair do Memora?"
    );

    if (!confirmed) {
      return;
    }

    const { error } = await signOut();

    if (error) {
      alert(`Não foi possível sair: ${error.message}`);
      return;
    }

    router.replace("/");
    router.refresh();
  }

  return (
    <aside className="sticky top-0 flex h-screen w-72 shrink-0 flex-col border-r border-zinc-800 bg-zinc-900 text-white">
      {/* Logo */}
      <div className="border-b border-zinc-800 p-7">
        <Link
          href="/dashboard"
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 shadow-lg shadow-blue-950/30">
            <Brain size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-bold">
              Memora
            </h1>

            <p className="mt-1 text-xs text-zinc-500">
              Sua segunda memória
            </p>
          </div>
        </Link>
      </div>

      {/* Navegação */}
      <nav className="flex-1 overflow-y-auto px-4 py-6">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-950/20"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                }`}
              >
                <Icon size={20} />

                <span>{item.title}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Usuário */}
      <div className="border-t border-zinc-800 p-4">
        <div className="mb-3 rounded-2xl border border-zinc-800 bg-zinc-950/50 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-sm font-bold text-white">
              {userInitial}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                {userName}
              </p>

              {userEmail && (
                <p className="mt-1 truncate text-xs text-zinc-500">
                  {userEmail}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Configurações */}
        <Link
          href="/settings"
          className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
            isActive("/settings")
              ? "bg-blue-600 text-white"
              : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
          }`}
        >
          <Settings size={20} />

          <span>Configurações</span>
        </Link>

        {/* Sair */}
        <button
          type="button"
          onClick={handleLogout}
          className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-zinc-400 transition hover:bg-red-600/15 hover:text-red-400"
        >
          <LogOut size={20} />

          <span>Sair</span>
        </button>
      </div>
    </aside>
  );
}