"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/services/authService";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

async function handleLogin() {

  console.log("Botão clicado");

  setLoading(true);

  const { error } = await signIn(email, password);

  console.log(error);

  setLoading(false);

  if (error) {
    alert(error.message);
    return;
  }

  router.push("/dashboard");
}

  return (
    <main className="min-h-screen bg-zinc-950 flex items-center justify-center">

      <div className="w-full max-w-md bg-zinc-900 rounded-2xl p-8 space-y-4">

        <h1 className="text-3xl font-bold text-white">
          Entrar
        </h1>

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
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-blue-600 py-3 rounded-lg text-white hover:bg-blue-700 transition"
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>

      </div>

    </main>
  );
}