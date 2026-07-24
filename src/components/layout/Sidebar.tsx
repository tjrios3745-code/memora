"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-gray-100 border-r border-gray-200 flex flex-col justify-between p-4">

      {/* TOPO */}
      <div>
        {/* LOGO */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold">
            🧠
          </div>
          <div>
            <h1 className="font-semibold">Memora</h1>
            <p className="text-xs text-gray-500">
              Converse com a sua vida.
            </p>
          </div>
        </div>

        {/* NAV */}
        <nav className="space-y-2">

          {/* ATIVO */}
          <Link href="/dashboard">
            <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium">
              🏠 Início
            </div>
          </Link>

          <Link href="/memories">
            <div className="flex items-center gap-3 px-4 py-2 rounded-xl text-gray-700 hover:bg-gray-200 transition">
              🧠 Biblioteca
            </div>
          </Link>

          <Link href="/favorites">
            <div className="flex items-center gap-3 px-4 py-2 rounded-xl text-gray-700 hover:bg-gray-200 transition">
              ⭐ Favoritas
            </div>
          </Link>

          <Link href="/recent">
            <div className="flex items-center gap-3 px-4 py-2 rounded-xl text-gray-700 hover:bg-gray-200 transition">
              🕒 Recentes
            </div>
          </Link>

          <Link href="/archived">
            <div className="flex items-center gap-3 px-4 py-2 rounded-xl text-gray-700 hover:bg-gray-200 transition">
              📦 Arquivadas
            </div>
          </Link>

        </nav>

        {/* CARD MEMORA AI */}
        <div className="mt-6 bg-gray-200 rounded-2xl p-4">
          <p className="font-medium text-sm">✨ Memora AI</p>
          <p className="text-xs text-gray-600 mt-1">
            Em breve você poderá conversar com todas as suas memórias.
          </p>

          <span className="inline-block mt-2 text-xs bg-purple-200 text-purple-700 px-2 py-1 rounded-full">
            Em desenvolvimento
          </span>
        </div>
      </div>

      {/* RODAPÉ */}
      <div>

        {/* PERFIL */}
        <div className="bg-gray-200 rounded-xl p-3 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-500 text-white flex items-center justify-center rounded-full text-sm">
            N
          </div>
          <div>
            <p className="text-sm font-medium">NINJA</p>
            <p className="text-xs text-gray-500">
              tk.drums1@gmail.com
            </p>
          </div>
        </div>

        {/* CONFIG */}
        <div className="flex items-center gap-2 mt-4 text-gray-600 text-sm cursor-pointer hover:text-black">
          ⚙️ Configurações
        </div>

      </div>

    </aside>
  );
}