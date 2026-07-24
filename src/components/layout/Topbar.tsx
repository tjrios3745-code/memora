"use client";

import { Search } from "lucide-react";

export default function Topbar() {
  return (
    <div className="w-full h-16 flex items-center justify-between px-6 bg-gray-50 border-b border-gray-200">

      {/* ESQUERDA */}
      <div className="flex flex-col">
        <span className="text-xs text-gray-400 uppercase">MEMORA</span>
        <span className="text-xs text-gray-400">2026 Edition</span>
      </div>

      {/* BUSCA */}
      <div className="flex-1 flex justify-center">
        <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full w-[420px]">
          <Search size={16} className="text-gray-400" />
          <input
            type="text"
            defaultValue="henry"
            className="bg-transparent outline-none text-sm w-full"
          />
        </div>
      </div>

      {/* DIREITA */}
      <div className="flex items-center gap-3">

        {/* TEMA */}
        <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-gray-200 hover:bg-gray-100">
          ☀️
        </button>

        {/* NOTIFICAÇÃO */}
        <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-gray-200 hover:bg-gray-100">
          🔔
        </button>

        {/* BOTÃO PRINCIPAL */}
        <button className="px-5 py-2 rounded-full text-white bg-gradient-to-r from-indigo-500 to-purple-600 shadow-md hover:scale-105 transition">
          + Nova memória
        </button>

        {/* AVATAR */}
        <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-medium">
          N
        </div>

      </div>
    </div>
  );
}