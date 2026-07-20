"use client";

import {
  type FormEvent,
  useEffect,
  useState,
} from "react";

import FileUploader from "@/components/memory/upload/FileUploader";
import Button from "@/components/ui/button/Button";

import type { Memory } from "@/types/memory";

export type MemoryFormData = {
  title: string;
  summary: string;
  content: string;
  category: string | null;
  tags: string[];
  files: File[];
};

type MemoryEditorProps = {
  initialData?: Memory | null;
  loading?: boolean;
  submitLabel?: string;
  onCancel: () => void;
  onSubmit: (
    data: MemoryFormData
  ) => Promise<void> | void;
};

export default function MemoryEditor({
  initialData = null,
  loading = false,
  submitLabel = "Salvar memória",
  onCancel,
  onSubmit,
}: MemoryEditorProps) {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [errorMessage, setErrorMessage] =
    useState("");

  useEffect(() => {
    setTitle(initialData?.title ?? "");
    setSummary(initialData?.summary ?? "");
    setContent(initialData?.content ?? "");
    setCategory(initialData?.category ?? "");
    setTagsText(
      initialData?.tags?.join(", ") ?? ""
    );

    setFiles([]);
    setErrorMessage("");
  }, [initialData]);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ): Promise<void> {
    event.preventDefault();

    setErrorMessage("");

    if (!title.trim()) {
      setErrorMessage(
        "Informe um título para a memória."
      );
      return;
    }

    const tags = tagsText
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    await onSubmit({
      title: title.trim(),
      summary: summary.trim(),
      content: content.trim(),
      category: category.trim() || null,
      tags,
      files,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <div>
        <label
          htmlFor="editor-title"
          className="mb-2 block text-sm font-medium text-zinc-300"
        >
          Título
        </label>

        <input
          id="editor-title"
          type="text"
          value={title}
          onChange={(event) =>
            setTitle(event.target.value)
          }
          disabled={loading}
          autoFocus
          placeholder="Título da memória"
          className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500 disabled:opacity-60"
        />
      </div>

      <div>
        <label
          htmlFor="editor-summary"
          className="mb-2 block text-sm font-medium text-zinc-300"
        >
          Resumo
        </label>

        <input
          id="editor-summary"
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
          htmlFor="editor-content"
          className="mb-2 block text-sm font-medium text-zinc-300"
        >
          Conteúdo
        </label>

        <textarea
          id="editor-content"
          value={content}
          onChange={(event) =>
            setContent(event.target.value)
          }
          disabled={loading}
          rows={8}
          placeholder="Conteúdo completo da memória"
          className="w-full resize-y rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500 disabled:opacity-60"
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label
            htmlFor="editor-category"
            className="mb-2 block text-sm font-medium text-zinc-300"
          >
            Categoria
          </label>

          <input
            id="editor-category"
            type="text"
            value={category}
            onChange={(event) =>
              setCategory(event.target.value)
            }
            disabled={loading}
            placeholder="Ex.: Trabalho"
            className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500 disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor="editor-tags"
            className="mb-2 block text-sm font-medium text-zinc-300"
          >
            Tags
          </label>

          <input
            id="editor-tags"
            type="text"
            value={tagsText}
            onChange={(event) =>
              setTagsText(event.target.value)
            }
            disabled={loading}
            placeholder="trabalho, projeto, importante"
            className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500 disabled:opacity-60"
          />
        </div>
      </div>

      <div>
        <div className="mb-3">
          <p className="text-sm font-medium text-zinc-300">
            Anexos
          </p>

          <p className="mt-1 text-xs leading-5 text-zinc-500">
            Adicione documentos, imagens, áudios ou
            vídeos relacionados a esta memória.
          </p>
        </div>

        <FileUploader
          disabled={loading}
          maxFiles={5}
          maxFileSizeMb={20}
          onFilesChange={setFiles}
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
          onClick={onCancel}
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
            : submitLabel}
        </Button>
      </div>
    </form>
  );
}