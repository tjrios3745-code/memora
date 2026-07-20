"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  CalendarDays,
  FileUp,
  MapPin,
  Plus,
  Sparkles,
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";

type WelcomeCardProps = {
  totalMemories?: number;
  favoriteMemories?: number;
  onNewMemory: () => void;
};

export default function WelcomeCard({
  totalMemories = 0,
  favoriteMemories = 0,
  onNewMemory,
}: WelcomeCardProps) {
  const { user } = useAuth();

  const [greeting, setGreeting] =
    useState("Olá");

  const [currentDate, setCurrentDate] =
    useState("Carregando data...");

  const userName =
    user?.user_metadata?.name?.trim() ||
    user?.email?.split("@")[0] ||
    "Usuário";

  const firstName =
    userName.split(" ")[0] || "Usuário";

  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();

    if (hour < 12) {
      setGreeting("Bom dia");
    } else if (hour < 18) {
      setGreeting("Boa tarde");
    } else {
      setGreeting("Boa noite");
    }

    const formattedDate =
      new Intl.DateTimeFormat("pt-BR", {
        weekday: "long",
        day: "2-digit",
        month: "long",
      }).format(now);

    setCurrentDate(formattedDate);
  }, []);

  return (
    <section
      className="relative overflow-hidden rounded-[32px] border p-6 shadow-xl sm:p-8 lg:p-10"
      style={{
        backgroundColor:
          "var(--background-card)",
        borderColor: "var(--border)",
        color: "var(--foreground)",
      }}
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative">
        <div className="flex flex-col gap-7 xl:flex-row xl:items-start xl:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.15em] text-violet-500">
              <Sparkles size={14} />

              Sua segunda memória
            </div>

            <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {greeting},{" "}

              <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-blue-500 bg-clip-text text-transparent">
                {firstName}
              </span>
              .
            </h1>

            <p
              className="mt-4 max-w-2xl text-base leading-7 sm:text-lg"
              style={{
                color:
                  "var(--foreground-muted)",
              }}
            >
              Sua central pessoal para guardar,
              encontrar e conectar tudo o que importa.
            </p>
          </div>

          <div
            className="flex items-center gap-3 self-start rounded-2xl border px-4 py-3"
            style={{
              borderColor: "var(--border)",
              backgroundColor:
                "var(--background-secondary)",
            }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
              <CalendarDays size={18} />
            </div>

            <div>
              <p
                className="text-xs font-bold uppercase tracking-wider"
                style={{
                  color:
                    "var(--foreground-muted)",
                }}
              >
                Hoje
              </p>

              <p className="mt-1 text-sm font-semibold capitalize">
                {currentDate}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto]">
          <div
            className="grid gap-3 rounded-3xl border p-4 sm:grid-cols-2"
            style={{
              borderColor: "var(--border)",
              backgroundColor:
                "var(--background-secondary)",
            }}
          >
            <SummaryItem
              value={totalMemories}
              label="memórias armazenadas"
            />

            <SummaryItem
              value={favoriteMemories}
              label="marcadas como favoritas"
            />
          </div>

          <button
            type="button"
            onClick={onNewMemory}
            className="flex min-h-24 items-center justify-center gap-3 rounded-3xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            <Plus size={21} />

            Nova memória
          </button>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <ActionPreview
            icon={<FileUp size={19} />}
            title="Importar arquivos"
            description="Adicione documentos, imagens, áudios e vídeos ao criar uma memória."
          />

          <ActionPreview
            icon={<MapPin size={19} />}
            title="Onde guardei?"
            description="Em breve você poderá registrar e encontrar objetos físicos."
            comingSoon
          />
        </div>
      </div>
    </section>
  );
}

function SummaryItem({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div
      className="rounded-2xl border p-4"
      style={{
        borderColor: "var(--border)",
        backgroundColor:
          "var(--background-card)",
      }}
    >
      <p className="text-3xl font-bold">
        {value}
      </p>

      <p
        className="mt-1 text-sm"
        style={{
          color: "var(--foreground-muted)",
        }}
      >
        {label}
      </p>
    </div>
  );
}

function ActionPreview({
  icon,
  title,
  description,
  comingSoon = false,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  comingSoon?: boolean;
}) {
  return (
    <div
      className={`flex items-start gap-4 rounded-2xl border p-4 ${
        comingSoon ? "opacity-65" : ""
      }`}
      style={{
        borderColor: "var(--border)",
        backgroundColor:
          "var(--background-secondary)",
      }}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-500">
        {icon}
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-semibold">
            {title}
          </p>

          {comingSoon && (
            <span
              className="rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider"
              style={{
                borderColor: "var(--border)",
                color:
                  "var(--foreground-muted)",
              }}
            >
              Em breve
            </span>
          )}
        </div>

        <p
          className="mt-1 text-xs leading-5"
          style={{
            color: "var(--foreground-muted)",
          }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}