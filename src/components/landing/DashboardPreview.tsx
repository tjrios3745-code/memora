"use client";

import {
  Brain,
  FileText,
  ImageIcon,
  Mic,
  Search,
  Send,
  Sparkles,
} from "lucide-react";

export default function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="pointer-events-none absolute -inset-10 rounded-[44px] bg-gradient-to-br from-blue-500/25 via-cyan-400/10 to-indigo-500/20 blur-3xl" />

      <div className="relative overflow-hidden rounded-[30px] border border-slate-700/80 bg-slate-900/95 shadow-[0_30px_90px_rgba(2,6,23,0.72)] backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex gap-2">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <span className="h-3 w-3 rounded-full bg-yellow-500" />
            <span className="h-3 w-3 rounded-full bg-green-500" />
          </div>

          <div className="flex items-center gap-2 text-sm font-semibold text-slate-300">
            <Brain
              size={17}
              className="text-blue-400"
            />
            Memora AI
          </div>

          <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
            Online
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3.5 text-slate-500">
            <Search size={18} />

            <span className="text-sm">
              Pesquisar qualquer memória...
            </span>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <ContentBadge
              icon={<FileText size={15} />}
              label="PDFs"
            />

            <ContentBadge
              icon={<ImageIcon size={15} />}
              label="Imagens"
            />

            <ContentBadge
              icon={<Mic size={15} />}
              label="Áudios"
            />
          </div>

          <div className="mt-6 space-y-4">
            <Message
              side="user"
              text="Quando é minha próxima reunião?"
            />

            <Message
              side="assistant"
              text="Sua próxima reunião está registrada para amanhã, às 14h."
            />

            <Message
              side="user"
              text="Onde salvei o contrato do projeto?"
            />

            <Message
              side="assistant"
              text="Encontrei o arquivo “Contrato do Projeto.pdf” na categoria Documentos."
              attachment="Contrato do Projeto.pdf"
            />
          </div>

          <div className="mt-6 flex items-end gap-3 rounded-2xl border border-slate-700 bg-slate-950/80 p-3">
            <div className="min-h-12 flex-1 px-2 py-3 text-sm text-slate-500">
              Pergunte qualquer coisa sobre suas memórias...
            </div>

            <button
              type="button"
              aria-label="Enviar pergunta"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-950/40 transition hover:bg-blue-500"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      <FloatingCard
        className="-left-6 top-24 hidden -rotate-6 lg:flex"
        icon={<FileText size={17} />}
        label="Documento PDF"
      />

      <FloatingCard
        className="-right-8 top-40 hidden rotate-6 lg:flex"
        icon={<ImageIcon size={17} />}
        label="Imagem"
      />

      <FloatingCard
        className="-bottom-5 left-16 hidden rotate-3 lg:flex"
        icon={<Mic size={17} />}
        label="Áudio"
      />
    </div>
  );
}

type ContentBadgeProps = {
  icon: React.ReactNode;
  label: string;
};

function ContentBadge({
  icon,
  label,
}: ContentBadgeProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950/60 px-3 py-1.5 text-xs font-medium text-slate-400">
      <span className="text-blue-400">
        {icon}
      </span>

      {label}
    </span>
  );
}

type MessageProps = {
  side: "user" | "assistant";
  text: string;
  attachment?: string;
};

function Message({
  side,
  text,
  attachment,
}: MessageProps) {
  const assistant = side === "assistant";

  return (
    <div
      className={`flex ${
        assistant
          ? "justify-start"
          : "justify-end"
      }`}
    >
      <div
        className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-6 ${
          assistant
            ? "border border-blue-500/20 bg-blue-500/10 text-slate-200"
            : "bg-blue-600 text-white"
        }`}
      >
        {assistant && (
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-blue-300">
            <Sparkles size={14} />
            Memora AI
          </div>
        )}

        <p>
          {text}
        </p>

        {attachment && (
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-xs text-slate-300">
            <FileText
              size={15}
              className="text-blue-400"
            />

            {attachment}
          </div>
        )}
      </div>
    </div>
  );
}

type FloatingCardProps = {
  className: string;
  icon: React.ReactNode;
  label: string;
};

function FloatingCard({
  className,
  icon,
  label,
}: FloatingCardProps) {
  return (
    <div
      className={`absolute items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2.5 text-xs font-medium text-slate-300 shadow-xl backdrop-blur-xl ${className}`}
    >
      <span className="text-blue-400">
        {icon}
      </span>

      {label}
    </div>
  );
}