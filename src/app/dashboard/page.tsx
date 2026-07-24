"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Sidebar from "@/components/Sidebar";

export default function DashboardPage() {
  const [memories, setMemories] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  const [isPro, setIsPro] = useState(false);
  const [loading, setLoading] = useState(true);

  // CHAT
  const [chat, setChat] = useState<any[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const { data: userData } = await supabase.auth.getUser();
    const currentUser = userData.user;

    if (!currentUser) {
      setLoading(false);
      return;
    }

    setUser(currentUser);

    const { data: profile } = await supabase
      .from("profiles")
      .select("is_pro")
      .eq("id", currentUser.id)
      .single();

    setIsPro(profile?.is_pro || false);

    const { data } = await supabase
      .from("entities")
      .select("*")
      .eq("user_id", currentUser.id)
      .order("created_at", { ascending: false });

    setMemories(data || []);
    setLoading(false);
  }

  // 💰 STRIPE
  async function virarPro() {
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      body: JSON.stringify({
        userId: user.id,
        email: user.email,
      }),
    });

    const data = await res.json();
    window.location.href = data.url;
  }

  // 🧠 SALVAR MEMÓRIA
  async function salvarMemoria() {
    await fetch("/api/memories/create", {
      method: "POST",
      body: JSON.stringify({
        title: "Nova memória",
        content: "Teste do Memora IA",
        userId: user.id,
      }),
    });

    loadData();
  }

  // 🤖 CHAT IA
  async function enviarMensagem() {
    if (!input) return;

    const res = await fetch("/api/chat", {
      method: "POST",
      body: JSON.stringify({
        message: input,
        userId: user.id,
      }),
    });

    const data = await res.json();

    setChat([
      ...chat,
      { role: "user", text: input },
      { role: "ai", text: data.reply },
    ]);

    setInput("");
  }

  if (loading) return <div className="p-10">Carregando...</div>;

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-6">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <input
            placeholder="Buscar memórias..."
            className="w-[400px] p-3 rounded-xl border"
          />

          <div className="flex gap-3">
            {!isPro && (
              <button
                onClick={virarPro}
                className="bg-yellow-400 px-4 py-2 rounded-xl font-bold"
              >
                🚀 Virar PRO
              </button>
            )}

            <button
              onClick={salvarMemoria}
              className="bg-purple-600 text-white px-4 py-2 rounded-xl"
            >
              + Nova memória
            </button>
          </div>
        </div>

        {/* ALERTA FREE */}
        {!isPro && (
          <div className="bg-yellow-200 p-4 rounded-xl mb-6 flex justify-between">
            <div>
              <strong>Plano FREE</strong> — limite de 5 memórias
            </div>

            <button
              onClick={virarPro}
              className="bg-yellow-400 px-3 py-1 rounded-lg"
            >
              Virar PRO
            </button>
          </div>
        )}

        {/* HERO */}
        <div className="bg-gradient-to-r from-purple-300 to-blue-300 p-6 rounded-2xl mb-6">
          <h1 className="text-2xl font-bold">
            Bom dia,{" "}
            <span className="text-purple-700">
              {user?.email?.split("@")[0] || "Ninja"}
            </span>
          </h1>

          <p>Sua central de memórias neurais</p>

          <div className="flex gap-4 mt-4">
            <div className="bg-white p-4 rounded-xl">
              Memórias: {memories.length}
            </div>

            <div className="bg-white p-4 rounded-xl">
              Favoritas: {memories.filter((m) => m.favorite).length}
            </div>
          </div>
        </div>

        {/* 🤖 IA */}
        <div className="mb-6">

          {!isPro ? (
            // 🔒 BLOQUEIO AQUI
            <div className="bg-yellow-200 p-4 rounded-xl text-center">
              🤖 IA disponível apenas no plano PRO
              <br />
              <button
                onClick={virarPro}
                className="mt-2 bg-black text-white px-4 py-1 rounded"
              >
                Virar PRO
              </button>
            </div>
          ) : (
            // 🧠 CHAT IA
            <div className="bg-white p-4 rounded-xl">
              <h2 className="font-bold mb-2">🤖 Memora IA</h2>

              <div className="h-64 overflow-y-auto mb-4">
                {chat.map((c, i) => (
                  <div
                    key={i}
                    className={c.role === "user" ? "text-right" : ""}
                  >
                    <p className="mb-2">{c.text}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 border p-2 rounded"
                  placeholder="Pergunte algo..."
                />

                <button
                  onClick={enviarMensagem}
                  className="bg-purple-600 text-white px-4 rounded"
                >
                  Enviar
                </button>
              </div>
            </div>
          )}

        </div>

        {/* MEMÓRIAS */}
        <div className="grid grid-cols-2 gap-4">
          {memories.map((m) => (
            <div key={m.id} className="bg-white p-4 rounded-xl shadow">
              <h2 className="font-bold">{m.title}</h2>
              <p className="text-gray-500">{m.content}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}