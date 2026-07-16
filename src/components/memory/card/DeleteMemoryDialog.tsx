"use client";

import { AlertTriangle, X } from "lucide-react";

import Button from "@/components/ui/button/Button";
import type { Memory } from "@/types/memory";

type DeleteMemoryDialogProps = {
  open: boolean;
  memory: Memory | null;
  loading?: boolean;
  onClose: () => void;
  onConfirm: (memory: Memory) => Promise<void> | void;
};

export default function DeleteMemoryDialog({
  open,
  memory,
  loading = false,
  onClose,
  onConfirm,
}: DeleteMemoryDialogProps) {
  if (!open || !memory) {
    return null;
  }

  async function handleConfirm() {
    if (!memory) {
      return;
    }

    await onConfirm(memory);
  }

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={() => {
        if (!loading) {
          onClose();
        }
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-memory-title"
        className="w-full max-w-md rounded-3xl border border-red-500/20 bg-zinc-900 p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
            <AlertTriangle size={24} />
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            aria-label="Fechar"
            className="rounded-xl p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        <h2
          id="delete-memory-title"
          className="mt-5 text-2xl font-bold text-white"
        >
          Excluir memória?
        </h2>

        <p className="mt-3 leading-7 text-zinc-400">
          A memória{" "}
          <strong className="text-white">
            “{memory.title}”
          </strong>{" "}
          será excluída permanentemente.
        </p>

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            disabled={loading}
            onClick={onClose}
          >
            Cancelar
          </Button>

          <Button
            type="button"
            variant="danger"
            disabled={loading}
            onClick={handleConfirm}
          >
            {loading
              ? "Excluindo..."
              : "Excluir memória"}
          </Button>
        </div>
      </div>
    </div>
  );
}