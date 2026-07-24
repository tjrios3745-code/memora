"use client";

import {
  type FormEvent,
  useEffect,
  useMemo,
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

  const tags = useMemo(
    () =>
      Array.from(
        new Set(
          tagsText
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean)
        )
      ),
    [tagsText]
  );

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

    if (title.trim().length > 150) {
      setErrorMessage(
        "O título deve possuir no máximo 150 caracteres."
      );

      return;
    }

    try {
      await onSubmit({
        title: title.trim(),
        summary: summary.trim(),
        content: content.trim(),
        category: category.trim() || null,
        tags,
        files,
      });
    } catch (error) {
      console.error(
        "Erro ao enviar formulário:",
        error
      );

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Não foi possível salvar a memória."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <EditorField
        id="editor-title"
        label="Título"
        description="Dê um nome fácil de identificar."
        required
      >
        <input
          id="editor-title"
          type="text"
          value={title}
          onChange={(event) =>
            setTitle(event.target.value)
          }
          disabled={loading}
          autoFocus
          maxLength={150}
          placeholder="Ex.: Contrato da internet"
          className={inputClassName}
          style={inputStyle}
        />

        <CharacterCounter
          current={title.length}
          maximum={150}
        />
      </EditorField>

      <EditorField
        id="editor-summary"
        label="Resumo"
        description="Uma descrição curta para facilitar a identificação."
      >
        <input
          id="editor-summary"
          type="text"
          value={summary}
          onChange={(event) =>
            setSummary(event.target.value)
          }
          disabled={loading}
          maxLength={300}
          placeholder="Ex.: Contrato referente ao plano principal"
          className={inputClassName}
          style={inputStyle}
        />

        <CharacterCounter
          current={summary.length}
          maximum={300}
        />
      </EditorField>

      <EditorField
        id="editor-content"
        label="Conteúdo"
        description="Registre todos os detalhes importantes."
      >
        <textarea
          id="editor-content"
          value={content}
          onChange={(event) =>
            setContent(event.target.value)
          }
          disabled={loading}
          rows={8}
          placeholder="Escreva o conteúdo completo da memória..."
          className={`${inputClassName} min-h-48 resize-y leading-7`}
          style={inputStyle}
        />
      </EditorField>

      <div className="grid gap-5 md:grid-cols-2">
        <EditorField
          id="editor-category"
          label="Categoria"
          description="Agrupe memórias relacionadas."
        >
          <input
            id="editor-category"
            type="text"
            value={category}
            onChange={(event) =>
              setCategory(event.target.value)
            }
            disabled={loading}
            maxLength={80}
            placeholder="Ex.: Trabalho"
            className={inputClassName}
            style={inputStyle}
          />
        </EditorField>

        <EditorField
          id="editor-tags"
          label="Tags"
          description="Separe as tags usando vírgulas."
        >
          <input
            id="editor-tags"
            type="text"
            value={tagsText}
            onChange={(event) =>
              setTagsText(event.target.value)
            }
            disabled={loading}
            placeholder="internet, contrato, importante"
            className={inputClassName}
            style={inputStyle}
          />
        </EditorField>
      </div>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border px-3 py-1 text-xs font-medium"
              style={{
                backgroundColor:
                  "var(--background-secondary)",
                borderColor: "var(--border)",
                color: "var(--foreground-muted)",
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <section>
        <div className="mb-4">
          <p className="text-sm font-semibold">
            Anexos
          </p>

          <p
            className="mt-1 text-xs leading-5"
            style={{
              color:
                "var(--foreground-muted)",
            }}
          >
            Arraste ou selecione documentos,
            imagens, áudios e vídeos relacionados.
          </p>
        </div>

        <FileUploader
          disabled={loading}
          maxFiles={10}
          maxFileSizeMb={25}
          onFilesChange={setFiles}
        />
      </section>

      {errorMessage && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
          {errorMessage}
        </div>
      )}

      <div
        className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end"
        style={{
          borderColor: "var(--border)",
        }}
      >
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

type EditorFieldProps = {
  id: string;
  label: string;
  description?: string;
  required?: boolean;
  children: React.ReactNode;
};

function EditorField({
  id,
  label,
  description,
  required = false,
  children,
}: EditorFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold"
      >
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>

      {description && (
        <p
          className="mb-3 text-xs leading-5"
          style={{
            color: "var(--foreground-muted)",
          }}
        >
          {description}
        </p>
      )}

      {children}
    </div>
  );
}

function CharacterCounter({
  current,
  maximum,
}: {
  current: number;
  maximum: number;
}) {
  return (
    <p
      className="mt-2 text-right text-[11px]"
      style={{
        color:
          current >= maximum
            ? "#ef4444"
            : "var(--foreground-muted)",
      }}
    >
      {current}/{maximum}
    </p>
  );
}

const inputClassName =
  "w-full rounded-xl border px-4 py-3 text-sm outline-none transition placeholder:opacity-60 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 disabled:cursor-not-allowed disabled:opacity-60";

const inputStyle = {
  backgroundColor:
    "var(--background-secondary)",
  borderColor: "var(--border)",
  color: "var(--foreground)",
};