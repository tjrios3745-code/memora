"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

import MemoryEditor, {
  type MemoryFormData,
} from "@/components/memory/editor/MemoryEditor";

type NewMemoryModalProps = {
  open: boolean;
  onClose: () => void;
  onSave: (
    data: MemoryFormData
  ) => Promise<void> | void;
};

export default function NewMemoryModal({
  open,
  onClose,
  onSave,
}: NewMemoryModalProps) {
  const [loading, setLoading] = useState(false);

  const [errorMessage, setErrorMessage] =
    useState("");

  useEffect(() => {
    if (open) {
      setErrorMessage("");
    }
  }, [open]);

  if (!open) {
    return null;
  }

  async function handleSave(
    data: MemoryFormData
  ): Promise<void> {
    try {
      setLoading(true);
      setErrorMessage("");

      await onSave(data);
    } catch (error) {
      console.error(
        "Erro ao salvar memória:",
        error
      );

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Não foi possível salvar a memória. Tente novamente."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleClose(): void {
    if (!loading) {
      onClose();
    }
  }

  function handleBackdropClick(): void {
    handleClose();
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
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl sm:p-8"
        onClick={(event) =>
          event.stopPropagation()
        }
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
              Registre informações e adicione
              arquivos relacionados.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            aria-label="Fechar"
            className="rounded-xl p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={21} />
          </button>
        </div>

        {errorMessage && (
          <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {errorMessage}
          </div>
        )}

        <MemoryEditor
          loading={loading}
          submitLabel="Criar memória"
          onCancel={handleClose}
          onSubmit={handleSave}
        />
      </div>
    </div>
  );
}