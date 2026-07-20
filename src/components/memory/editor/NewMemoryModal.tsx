"use client";

import {
  useEffect,
  useState,
} from "react";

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
  const [loading, setLoading] =
    useState(false);

  const [errorMessage, setErrorMessage] =
    useState("");

  useEffect(() => {
    if (!open) {
      return;
    }

    setErrorMessage("");

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKeyDown(
      event: KeyboardEvent
    ): void {
      if (
        event.key === "Escape" &&
        !loading
      ) {
        onClose();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [open, loading, onClose]);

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

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-memory-title"
        aria-describedby="new-memory-description"
        className="max-h-[94dvh] w-full overflow-y-auto rounded-t-3xl border shadow-2xl sm:max-w-3xl sm:rounded-3xl"
        style={{
          backgroundColor:
            "var(--background-card)",
          borderColor: "var(--border)",
          color: "var(--foreground)",
        }}
        onClick={(event) =>
          event.stopPropagation()
        }
      >
        <div
          className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b px-5 py-5 backdrop-blur-xl sm:px-8 sm:py-6"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--background-card) 92%, transparent)",
            borderColor: "var(--border)",
          }}
        >
          <div className="min-w-0">
            <h2
              id="new-memory-title"
              className="text-xl font-bold sm:text-2xl"
            >
              Nova memória
            </h2>

            <p
              id="new-memory-description"
              className="mt-1 text-sm leading-6"
              style={{
                color:
                  "var(--foreground-muted)",
              }}
            >
              Registre informações e adicione
              arquivos relacionados.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            aria-label="Fechar modal"
            title="Fechar"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-white/5"
            style={{
              borderColor: "var(--border)",
              color:
                "var(--foreground-muted)",
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 py-5 sm:px-8 sm:py-7">
          {errorMessage && (
            <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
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
    </div>
  );
}