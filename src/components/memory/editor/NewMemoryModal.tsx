"use client";

import { FormEvent, useEffect, useState } from "react";
import { X } from "lucide-react";

import Button from "@/components/ui/button/Button";

type NewMemoryData = {
  title: string;
  summary: string;
  content: string;
};

type NewMemoryModalProps = {
  open: boolean;
  onClose: () => void;
  onSave: (data: NewMemoryData) => Promise<void> | void;
};

export default function NewMemoryModal({
  open,
  onClose,
  onSave,
}: NewMemoryModalProps) {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!open) {
      return;
    }

    setTitle("");
    setSummary("");
    setContent("");
    setErrorMessage("");
  }, [open]);

  if (!open) {
    return null;
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setErrorMessage("");

    if (!title.trim()) {
      setErrorMessage("Informe um título para a memória.");
      return;
    }

    try {
      setLoading(true);

      await onSave({
        title: title.trim(),
        summary: summary.trim(),
        content: content.trim(),
      });
    } catch (error) {
      console.error("Erro ao salvar memória:", error);

      setErrorMessage(
        "Não foi possível salvar a memória. Tente novamente."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleBackdropClick() {
    if (!loading) {
      onClose();
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-memory-title"
        className="w-full max-w-2xl rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-7 flex items-start justify-between gap-4">
          <div>
            <h2
              id="new-memory-title"
              className="text-2xl font-bold text-white"
            >
              Nova memória
            </h2>

            <p className="mt-2 text-sm text-zinc-400">
              Registre uma informação importante.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            aria-label="Fechar"
            className="rounded-xl p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white disabled:opacity-50"
          >
            <X size={21} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div>
            <label
              htmlFor="memory-title"
              className="mb-2 block text-sm font-medium text-zinc-300"
            >
              Título
            </label>

            <input
              id="memory-title"
              type="text"
              value={title}
              onChange={(event) =>
                setTitle(event.target.value)
              }
              disabled={loading}
              autoFocus
              placeholder="Ex.: Reunião do projeto"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500 disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="memory-summary"
              className="mb-2 block text-sm font-medium text-zinc-300"
            >
              Resumo
            </label>

            <input
              id="memory-summary"
              type="text"
              value={summary}
              onChange={(event) =>
                setSummary(event.target.value)
              }
              disabled={loading}
              placeholder="Uma descrição curta"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500 disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="memory-content"
              className="mb-2 block text-sm font-medium text-zinc-300"
            >
              Conteúdo
            </label>

            <textarea
              id="memory-content"
              value={content}
              onChange={(event) =>
                setContent(event.target.value)
              }
              disabled={loading}
              rows={8}
              placeholder="Escreva os detalhes da memória..."
              className="w-full resize-y rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500 disabled:opacity-60"
            />
          </div>

          {errorMessage && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {errorMessage}
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-zinc-800 pt-5 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancelar
            </Button>

            <Button
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Salvando..."
                : "Criar memória"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}