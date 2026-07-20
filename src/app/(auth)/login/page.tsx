"use client";

import Link from "next/link";
import { useState } from "react";

import { signIn } from "@/services/authService";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] =
    useState("");

  async function handleLogin(
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> {
    event.preventDefault();

    const normalizedEmail = email
      .trim()
      .toLowerCase();

    setErrorMessage("");

    if (!normalizedEmail || !password) {
      setErrorMessage(
        "Informe o e-mail e a senha."
      );

      return;
    }

    try {
      setLoading(true);

      const {
        data,
        error,
      } = await signIn(
        normalizedEmail,
        password
      );

      if (error) {
        throw error;
      }

      if (!data.session) {
        throw new Error(
          "O login foi realizado, mas nenhuma sessão foi criada."
        );
      }

      /*
       * Usamos location.replace para garantir que
       * o AuthGuard carregue a sessão já salva pelo
       * Supabase, inclusive no celular.
       */
      window.location.replace("/dashboard");
    } catch (error) {
      console.error(
        "Erro ao fazer login:",
        error
      );

      setErrorMessage(
        error instanceof Error
          ? translateLoginError(error.message)
          : "Não foi possível entrar no Memora."
      );

      setLoading(false);
    }
  }

  return (
    <main
      className="flex min-h-screen items-center justify-center px-4 py-8"
      style={{
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md space-y-5 rounded-3xl border p-6 shadow-xl sm:p-8"
        style={{
          backgroundColor:
            "var(--background-card)",
          borderColor: "var(--border)",
        }}
      >
        <div>
          <h1 className="text-3xl font-bold">
            Entrar
          </h1>

          <p
            className="mt-2 text-sm"
            style={{
              color:
                "var(--foreground-muted)",
            }}
          >
            Acesse sua conta do Memora.
          </p>
        </div>

        <div>
          <label
            htmlFor="login-email"
            className="mb-2 block text-sm font-medium"
          >
            E-mail
          </label>

          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
            disabled={loading}
            autoComplete="email"
            inputMode="email"
            placeholder="seuemail@exemplo.com"
            className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-blue-500 disabled:opacity-60"
            style={{
              backgroundColor:
                "var(--background-secondary)",
              borderColor: "var(--border)",
              color: "var(--foreground)",
            }}
          />
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="mb-2 block text-sm font-medium"
          >
            Senha
          </label>

          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(event) =>
              setPassword(event.target.value)
            }
            disabled={loading}
            autoComplete="current-password"
            placeholder="Digite sua senha"
            className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-blue-500 disabled:opacity-60"
            style={{
              backgroundColor:
                "var(--background-secondary)",
              borderColor: "var(--border)",
              color: "var(--foreground)",
            }}
          />
        </div>

        {errorMessage && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            {errorMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 py-3 font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? "Entrando..."
            : "Entrar"}
        </button>

        <p
          className="text-center text-sm"
          style={{
            color:
              "var(--foreground-muted)",
          }}
        >
          Ainda não possui uma conta?{" "}
          <Link
            href="/register"
            className="font-semibold text-blue-500 hover:underline"
          >
            Criar conta
          </Link>
        </p>
      </form>
    </main>
  );
}

function translateLoginError(
  message: string
): string {
  const normalized =
    message.toLowerCase();

  if (
    normalized.includes(
      "invalid login credentials"
    )
  ) {
    return "E-mail ou senha incorretos.";
  }

  if (
    normalized.includes(
      "email not confirmed"
    )
  ) {
    return "Confirme seu e-mail antes de entrar.";
  }

  if (
    normalized.includes("failed to fetch")
  ) {
    return "Não foi possível conectar ao servidor. Verifique sua internet.";
  }

  return message;
}