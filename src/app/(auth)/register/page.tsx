"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signUp } from "@/services/authService";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    setLoading(true);

    const { error } = await signUp(
      name,
      email,
      password
    );

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Conta criada com sucesso! Verifique seu e-mail.");

    router.push("/login");
  }

  return (
    <main className="min-h-screen bg-zinc-950 flex items-center justify-center">

      <div className="w-full max-w-md bg-zinc-900 rounded-2xl p-8 space-y-4">

        <h1 className="text-3xl font-bold text-white">
          Criar conta
        </h1>

        <input
          placeholder="Nome"
          className="w-full p-3 rounded-lg bg-zinc-800 text-white"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 rounded-lg bg-zinc-800 text-white"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Senha"
          className="w-full p-3 rounded-lg bg-zinc-800 text-white"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full bg-blue-600 py-3 rounded-lg text-white hover:bg-blue-700 transition"
        >
          {loading ? "Criando..." : "Criar conta"}
        </button>

      </div>

    </main>
  );
}