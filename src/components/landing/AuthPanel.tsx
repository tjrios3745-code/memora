"use client";

import { FormEvent, useState } from "react";
import { Eye, EyeOff, X } from "lucide-react";
import { useRouter } from "next/navigation";

import { signIn, signUp } from "@/services/authService";

export type AuthMode = "login" | "register";

type AuthPanelProps = {
  mode: AuthMode;
  onClose: () => void;
  onChangeMode: (mode: AuthMode) => void;
};

export default function AuthPanel({
  mode,
  onClose,
  onChangeMode,
}: AuthPanelProps) {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setErrorMessage("");

    if (!email.trim() || !password.trim()) {
      setErrorMessage("Informe o e-mail e a senha.");
      return;
    }

    if (mode === "register" && !name.trim()) {
      setErrorMessage("Informe seu nome.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    try {
      setLoading(true);

      if (mode === "login") {
        const { error } = await signIn(
          email.trim(),
          password
        );

        if (error) {
          setErrorMessage(error.message);
          return;
        }

        router.push("/dashboard");
        router.refresh();
        return;
      }

      const { data, error } = await signUp(
        name.trim(),
        email.trim(),
        password
      );

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      if (data.session) {
        router.push("/dashboard");
        router.refresh();
        return;
      }

      setMessage(
        "Conta criada com sucesso. Verifique seu e-mail para confirmar o cadastro."
      );
    } catch (error) {
      console.error("Erro na autenticação:", error);

      setErrorMessage(
        "Não foi possível concluir a operação. Tente novamente."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="auth-panel"
      className="mx-auto mt-12 w-full max-w-xl scroll-mt-28"
    >
      <div className="rounded-3xl border border-zinc-800 bg-zinc-900/95 p-6 shadow-2xl shadow-blue-950/20 backdrop-blur-xl sm:p-8">
        <div className="mb-7 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white">
              {mode === "login"
                ? "Entrar no Memora"
                : "Criar sua conta"}
            </h2>

            <p className="mt-2 text-zinc-400">
              {mode === "login"
                ? "Acesse sua segunda memória."
                : "Comece gratuitamente a guardar o que importa."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar formulário"
            className="rounded-xl p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="mb-4">
              <label
                htmlFor="auth-name"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Nome
              </label>

              <input
                id="auth-name"
                type="text"
                autoComplete="name"
                placeholder="Seu nome"
                value={name}
                onChange={(event) => setName(event.target.value)}
                disabled={loading}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-5 py-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500 disabled:opacity-60"
              />
            </div>
          )}

          <div className="mb-4">
            <label
              htmlFor="auth-email"
              className="mb-2 block text-sm font-medium text-zinc-300"
            >
              E-mail
            </label>

            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              placeholder="voce@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={loading}
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-5 py-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500 disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="mb-2 block text-sm font-medium text-zinc-300"
            >
              Senha
            </label>

            <div className="relative">
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                autoComplete={
                  mode === "login"
                    ? "current-password"
                    : "new-password"
                }
                placeholder="Mínimo de 6 caracteres"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                disabled={loading}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-5 py-4 pr-14 text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500 disabled:opacity-60"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword((current) => !current)
                }
                aria-label={
                  showPassword
                    ? "Ocultar senha"
                    : "Mostrar senha"
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 transition hover:text-white"
              >
                {showPassword ? (
                  <EyeOff size={21} />
                ) : (
                  <Eye size={21} />
                )}
              </button>
            </div>
          </div>

          {errorMessage && (
            <div className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {errorMessage}
            </div>
          )}

          {message && (
            <div className="mt-5 rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-300">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-7 w-full rounded-xl bg-blue-600 py-4 text-lg font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Aguarde..."
              : mode === "login"
                ? "Entrar"
                : "Criar conta"}
          </button>
        </form>

        <div className="mt-6 border-t border-zinc-800 pt-6 text-center text-sm text-zinc-400">
          {mode === "login" ? (
            <>
              Ainda não possui uma conta?{" "}
              <button
                type="button"
                onClick={() => onChangeMode("register")}
                className="font-semibold text-blue-400 transition hover:text-blue-300"
              >
                Criar conta
              </button>
            </>
          ) : (
            <>
              Já possui uma conta?{" "}
              <button
                type="button"
                onClick={() => onChangeMode("login")}
                className="font-semibold text-blue-400 transition hover:text-blue-300"
              >
                Entrar
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}