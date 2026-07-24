"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function NewMemoryModal({ open, onClose, onSaved }: any) {
  const [titulo, setTitulo] = useState("");
  const [conteudo, setConteudo] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  // 🚀 UPLOAD PARA SUPABASE
  async function handleUpload() {
    if (!file) return null;

    const fileName = `${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from("memoria-arquivos")
      .upload(fileName, file);

    if (error) {
      console.error(error);
      alert("Erro ao enviar arquivo");
      return null;
    }

    const { data } = supabase.storage
      .from("memoria-arquivos")
      .getPublicUrl(fileName);

    return data.publicUrl;
  }

  // 🧠 SALVAR COM IA
  async function handleSave() {
    if (!titulo) return alert("Digite um título");

    setLoading(true);

    let fileUrl = null;
    let resumoIA = conteudo;

    try {
      // 📤 Upload arquivo
      if (file) {
        fileUrl = await handleUpload();

        // 🤖 IA lendo arquivo
        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/processar-arquivo", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();

        if (data.resumo) {
          resumoIA = data.resumo;
        }
      }

      // 💾 salvar no banco
      const { error } = await supabase.from("memories").insert([
        {
          title: titulo,
          content: resumoIA,
          tags,
          arquivo_url: fileUrl,
          favorite: false,
        },
      ]);

      if (error) {
        console.error(error);
        alert("Erro ao salvar memória");
        return;
      }

      // reset
      setTitulo("");
      setConteudo("");
      setTags([]);
      setFile(null);

      onSaved();
      onClose();

    } catch (err) {
      console.error(err);
      alert("Erro geral ao salvar");
    }

    setLoading(false);
  }

  // ➕ TAG
  function addTag() {
    if (!tagInput) return;
    if (tags.includes(tagInput)) return;

    setTags([...tags, tagInput]);
    setTagInput("");
  }

  function removeTag(tag: string) {
    setTags(tags.filter((t) => t !== tag));
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white p-6 rounded-2xl w-[520px] shadow-2xl">

        <h2 className="text-xl font-bold mb-4">
          Nova memória
        </h2>

        {/* TÍTULO */}
        <input
          placeholder="Título"
          className="w-full border p-3 rounded mb-3"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />

        {/* CONTEÚDO */}
        <textarea
          placeholder="Digite algo ou deixe a IA resumir o arquivo..."
          className="w-full border p-3 rounded mb-3"
          value={conteudo}
          onChange={(e) => setConteudo(e.target.value)}
        />

        {/* TAGS */}
        <div className="mb-4">
          <div className="flex gap-2 mb-2">
            <input
              placeholder="Adicionar tag"
              className="flex-1 border p-2 rounded"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
            />

            <button
              onClick={addTag}
              className="px-3 py-2 bg-purple-500 text-white rounded"
            >
              +
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <div
                key={tag}
                className="bg-purple-100 text-purple-700 px-2 py-1 rounded flex items-center gap-1"
              >
                #{tag}
                <button onClick={() => removeTag(tag)}>✕</button>
              </div>
            ))}
          </div>
        </div>

        {/* UPLOAD */}
        <div className="mb-4">
          <input
            type="file"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />

          {file && (
            <p className="text-sm text-gray-500 mt-1">
              📎 {file.name}
            </p>
          )}
        </div>

        {/* BOTÕES */}
        <div className="flex justify-end gap-2">

          <button
            className="px-4 py-2 rounded bg-gray-200"
            onClick={onClose}
          >
            Cancelar
          </button>

          <button
            disabled={loading}
            className="px-4 py-2 rounded bg-gradient-to-r from-purple-500 to-blue-500 text-white"
            onClick={handleSave}
          >
            {loading ? "Salvando..." : "Salvar"}
          </button>

        </div>

      </div>
    </div>
  );
}