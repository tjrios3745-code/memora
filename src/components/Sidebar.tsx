"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  function isActive(path: string) {
    return pathname === path;
  }

  const itemClass = (path: string) =>
    `px-4 py-2 rounded-xl flex items-center gap-2 cursor-pointer transition ${
      isActive(path)
        ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white"
        : "text-gray-600 hover:bg-gray-100"
    }`;

  return (
    <div className="w-[260px] h-screen bg-white border-r p-5 flex flex-col justify-between">

      {/* TOPO */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white">
            🧠
          </div>

          <div>
            <p className="font-semibold">Memora</p>
            <p className="text-xs text-gray-500">
              Converse com a sua vida.
            </p>
          </div>
        </div>

        <p className="text-xs text-gray-400 mb-2">NAVEGAÇÃO</p>

        <div className="space-y-2">

          <Link href="/dashboard" className={itemClass("/dashboard")}>
            🏠 Início
          </Link>

          <Link href="/biblioteca" className={itemClass("/biblioteca")}>
            📚 Biblioteca
          </Link>

          <Link href="/favoritas" className={itemClass("/favoritas")}>
            ⭐ Favoritas
          </Link>

          <Link href="/recentes" className={itemClass("/recentes")}>
            🕒 Recentes
          </Link>

          <Link href="/arquivadas" className={itemClass("/arquivadas")}>
            🗄 Arquivadas
          </Link>

        </div>

        {/* CARD IA */}
        <div className="bg-gray-100 p-4 rounded-xl mt-6">
          <p className="font-semibold text-sm">Memora AI</p>
          <p className="text-xs text-gray-500 mt-1">
            Em breve você poderá conversar com suas memórias.
          </p>

          <div className="text-xs bg-purple-200 text-purple-700 px-2 py-1 rounded mt-2 w-fit">
            Em desenvolvimento
          </div>
        </div>
      </div>

      {/* USUÁRIO */}
      <div>
        <div className="bg-gray-100 p-3 rounded-xl flex items-center gap-2">
          <div className="w-8 h-8 bg-purple-500 text-white flex items-center justify-center rounded-full">
            N
          </div>

          <div>
            <p className="text-sm font-semibold">NINJA</p>
            <p className="text-xs text-gray-500">
              tk.drums1@gmail.com
            </p>
          </div>
        </div>

        <Link
          href="/configuracoes"
          className="text-sm text-gray-600 mt-3 px-2 block"
        >
          ⚙️ Configurações
        </Link>
      </div>

    </div>
  );
}