"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function NewMemoryModal({ open, onClose, onSaved }: any) {
  const [titulo, setTitulo] = useState("");
  const [conteudo, setConteudo] = useState("");

  if (!open) return null;

  async function handleSave() {
    if (!titulo) return alert("Digite um título");

    await supabase.from("memorias").insert([
      {
        titulo,
        conteudo,
        favorito: false,
      },
    ]);

    setTitulo("");
    setConteudo("");

    onSaved();
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white p-6 rounded-xl w-[400px] shadow-xl">

        <h2 className="text-lg font-bold mb-4">Nova memória</h2>

        <input
          placeholder="Título"
          className="w-full border p-2 rounded mb-3"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />

        <textarea
          placeholder="Conteúdo"
          className="w-full border p-2 rounded mb-4"
          value={conteudo}
          onChange={(e) => setConteudo(e.target.value)}
        />

        <div className="flex justify-end gap-2">
          <button
            className="px-3 py-2 rounded bg-gray-200"
            onClick={onClose}
          >
            Cancelar
          </button>

          <button
            className="px-3 py-2 rounded bg-purple-600 text-white"
            onClick={handleSave}
          >
            Salvar
          </button>
        </div>

      </div>
    </div>
  );
}