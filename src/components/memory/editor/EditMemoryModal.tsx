"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

import MemoryEditor, {
  type MemoryFormData,
} from "@/components/memory/editor/MemoryEditor";

import type { Memory } from "@/types/memory";

type EditMemoryModalProps = {
  open: boolean;
  memory: Memory | null;
  onClose: () => void;
  onSave: (
    id: string,
    data: MemoryFormData
  ) => Promise<void> | void;
};

export default function EditMemoryModal({
  open,
  memory,
  onClose,
  onSave,
}: EditMemoryModalProps) {
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (open) {
      setErrorMessage("");
    }
  }, [open, memory]);

  async function handleSave(
    data: MemoryFormData
  ): Promise<void> {
    if (!memory) {
      return;
    }

    try {
      setLoading(true);
      setErrorMessage("");

      await onSave(memory.id, data);
    } catch (error) {
      console.error("Erro ao editar memória:", error);

      setErrorMessage(
        "Não foi possível atualizar a memória. Tente novamente."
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

  if (!open || !memory) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-memory-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-7 flex items-start justify-between gap-4">
          <div>
            <h2
              id="edit-memory-title"
              className="text-2xl font-bold text-white"
            >
              Editar memória
            </h2>

            <p className="mt-2 text-sm text-zinc-400">
              Atualize as informações desta memória.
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

        {errorMessage && (
          <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {errorMessage}
          </div>
        )}

        <MemoryEditor
          initialData={memory}
          loading={loading}
          submitLabel="Salvar alterações"
          onCancel={onClose}
          onSubmit={handleSave}
        />
      </div>
    </div>
  );
}