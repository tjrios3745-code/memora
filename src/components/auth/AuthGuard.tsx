/**
 * ============================================================
 * MEMORA AI
 * Componente de Proteção de Rotas
 * Arquivo: src/components/auth/AuthGuard.tsx
 * Versão: Beta 0.1
 * ============================================================
 */

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { getUser } from "@/services/authService";

type AuthGuardProps = {
  children: React.ReactNode;
};

export default function AuthGuard({
  children,
}: AuthGuardProps) {
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkUser() {
      try {
        const {
          data: { user },
        } = await getUser();

        if (!user) {
          router.replace("/login");
          return;
        }

        setLoading(false);
      } catch (error) {
        console.error("Erro ao verificar autenticação:", error);
        router.replace("/login");
      }
    }

    checkUser();
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">
        <div className="text-center">
          <div className="mb-4 text-3xl">🧠</div>

          <p className="text-zinc-400">
            Verificando autenticação...
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}