"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function BibliotecaPage() {
  const [memorias, setMemorias] = useState<any[]>([]);
  const [busca, setBusca] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [preview, setPreview] = useState<any>(null);

  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    const { data } = await supabase
      .from("memories")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) setMemorias(data);
  }

  function iconByType(url: string) {
    if (!url) return "🧠";
    if (url.includes(".pdf")) return "📄";
    if (url.match(/\.(jpg|png|jpeg|webp)/)) return "🖼️";
    if (url.match(/\.(mp3|wav|ogg)/)) return "🎤";
    return "📁";
  }

  const filtradas = memorias.filter((m) =>
    m.title?.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="bg-gray-100 min-h-screen p-8">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">📚 Biblioteca</h1>

        <div className="flex gap-2">
          <button
            onClick={() => setView("grid")}
            className={`p-2 rounded-lg border ${
              view === "grid" ? "bg-white shadow" : ""
            }`}
          >
            ⬛⬛
          </button>

          <button
            onClick={() => setView("list")}
            className={`p-2 rounded-lg border ${
              view === "list" ? "bg-white shadow" : ""
            }`}
          >
            ☰
          </button>
        </div>
      </div>

      {/* BUSCA */}
      <div className="flex justify-center mb-8">
        <input
          placeholder="Pesquisar na biblioteca..."
          className="w-[500px] p-3 rounded-xl border shadow-sm"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      {/* UPLOAD */}
      <div className="border-2 border-dashed rounded-2xl p-10 text-center mb-10 bg-white/60 backdrop-blur">
        <p className="text-gray-500 mb-3">
          Arraste arquivos aqui ou envie manualmente
        </p>

        <input
          type="file"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;

            const fileName = `${Date.now()}-${file.name}`;

            await supabase.storage
              .from("memoria-arquivos")
              .upload(fileName, file);

            const { data } = supabase.storage
              .from("memoria-arquivos")
              .getPublicUrl(fileName);

            await supabase.from("memories").insert([
              {
                title: file.name,
                arquivo_url: data.publicUrl,
              },
            ]);

            carregar();
          }}
        />

        <button className="mt-4 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl shadow">
          Enviar Arquivo
        </button>
      </div>

      {/* GRID */}
      {view === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">

          {filtradas.map((m) => (
            <div
              key={m.id}
              className="bg-white p-5 rounded-2xl shadow hover:shadow-xl hover:scale-[1.02] transition cursor-pointer"
              onClick={() => setPreview(m)}
            >

              {/* TOPO */}
              <div className="flex justify-between items-start mb-3">

                <div className="flex items-center gap-3">
                  <div className="text-2xl">
                    {iconByType(m.arquivo_url)}
                  </div>

                  <div>
                    <p className="font-semibold">{m.title}</p>
                    <p className="text-xs text-gray-400">
                      {new Date(m.created_at).toLocaleDateString("pt-BR")}
                    </p>
                  </div>
                </div>

                <span className="text-yellow-400 text-lg">
                  {m.favorite ? "★" : "☆"}
                </span>

              </div>

              {/* TAG */}
              {m.tags?.[0] && (
                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                  #{m.tags[0]}
                </span>
              )}

              {/* AÇÕES */}
              <div className="flex gap-4 mt-4 text-sm">
                <button className="text-blue-500 hover:underline">
                  Editar
                </button>
                <button className="text-red-500 hover:underline">
                  Excluir
                </button>
              </div>

            </div>
          ))}

        </div>
      ) : (

        /* LISTA */
        <div className="bg-white rounded-2xl shadow divide-y mb-10">

          {filtradas.map((m) => (
            <div
              key={m.id}
              className="flex items-center justify-between p-4 hover:bg-gray-50 cursor-pointer"
              onClick={() => setPreview(m)}
            >

              <div className="flex items-center gap-4">

                <div className="text-xl">
                  {iconByType(m.arquivo_url)}
                </div>

                <div>
                  <p className="font-medium">{m.title}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(m.created_at).toLocaleDateString("pt-BR")}
                  </p>
                </div>

              </div>

              {m.tags?.[0] && (
                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                  #{m.tags[0]}
                </span>
              )}

            </div>
          ))}

        </div>
      )}

      {/* PREVIEW */}
      {preview && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white p-6 rounded-xl w-[500px] shadow-xl">

            <h2 className="text-xl font-bold mb-3">
              {preview.title}
            </h2>

            {preview.arquivo_url && (
              <a
                href={preview.arquivo_url}
                target="_blank"
                className="text-blue-500 underline"
              >
                Abrir arquivo
              </a>
            )}

            <button
              onClick={() => setPreview(null)}
              className="mt-4 px-4 py-2 bg-gray-200 rounded"
            >
              Fechar
            </button>

          </div>

        </div>
      )}

    </div>
  );
}